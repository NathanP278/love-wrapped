import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('html-to-image', () => ({
  toBlob: vi.fn(),
}));

import { toBlob } from 'html-to-image';
import { exportCardAsPng } from './exportCard';

describe('exportCardAsPng', () => {
  const fakeBlob = new Blob(['png-bytes'], { type: 'image/png' });
  let node: HTMLDivElement;

  beforeEach(() => {
    node = document.createElement('div');
    vi.mocked(toBlob).mockResolvedValue(fakeBlob);
    vi.stubGlobal('URL', {
      createObjectURL: vi.fn(() => 'blob:fake-url'),
      revokeObjectURL: vi.fn(),
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('uses navigator.share when file sharing is supported', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    const canShare = vi.fn().mockReturnValue(true);
    Object.defineProperty(navigator, 'share', { configurable: true, value: share });
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: canShare });

    const res = await exportCardAsPng(node, 'wrapped-23.png');
    expect(res).toBe('shared');
    expect(share).toHaveBeenCalledTimes(1);
  });

  it('returns cancelled without throwing if native share sheet is aborted', async () => {
    const abortErr = new DOMException('Cancelled', 'AbortError');
    Object.defineProperty(navigator, 'share', {
      configurable: true,
      value: vi.fn().mockRejectedValue(abortErr),
    });
    Object.defineProperty(navigator, 'canShare', {
      configurable: true,
      value: vi.fn().mockReturnValue(true),
    });

    const res = await exportCardAsPng(node, 'wrapped-23.png');
    expect(res).toBe('cancelled');
  });

  it('falls back to anchor download when navigator.share is unavailable', async () => {
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: undefined });

    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => undefined);

    const res = await exportCardAsPng(node, 'wrapped-23.png');
    expect(res).toBe('downloaded');
    expect(clickSpy).toHaveBeenCalledTimes(1);
    expect(vi.mocked(toBlob).mock.calls[0]?.[1]).toMatchObject({ cacheBust: false });
  });

  it('inlines non-data images and runs WebKit warm-up passes on iPhone Safari', async () => {
    const img = document.createElement('img');
    img.src = 'https://love-wrapped.vercel.app/photos/19.jpg';
    node.appendChild(img);

    const imgBlob = new Blob(['jpeg-bytes'], { type: 'image/jpeg' });
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        blob: () => Promise.resolve(imgBlob),
      })
    );

    Object.defineProperty(navigator, 'userAgent', {
      configurable: true,
      value:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
    });
    Object.defineProperty(navigator, 'share', { configurable: true, value: undefined });
    Object.defineProperty(navigator, 'canShare', { configurable: true, value: undefined });
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => undefined);

    let capturedSrcDuringExport = '';
    vi.mocked(toBlob).mockImplementation(async (el) => {
      const innerImg = el.querySelector('img');
      capturedSrcDuringExport = innerImg?.getAttribute('src') ?? '';
      return fakeBlob;
    });

    await exportCardAsPng(node, 'wrapped-23.png');

    expect(capturedSrcDuringExport).toMatch(/^data:image\/jpeg;base64,/);
    // Warm-up passes + final render on iOS WebKit
    expect(vi.mocked(toBlob).mock.calls.length).toBeGreaterThanOrEqual(2);
    // Restores original src after export
    expect(img.getAttribute('src')).toBe('https://love-wrapped.vercel.app/photos/19.jpg');
  });
});
