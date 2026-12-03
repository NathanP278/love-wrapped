import { toBlob } from 'html-to-image';

export type ExportResult = 'shared' | 'downloaded' | 'cancelled';

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to encode image data URL.'));
      }
    };
    reader.onerror = () => reject(reader.error ?? new Error('FileReader error'));
    reader.readAsDataURL(blob);
  });
}

export async function fetchImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { mode: 'cors', credentials: 'same-origin' });
    if (!res.ok) return null;
    const blob = await res.blob();
    return await blobToDataUrl(blob);
  } catch {
    return null;
  }
}

function isWebKitSafari(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIOS = /iPad|iPhone|iPod/i.test(ua);
  const isSafari = /Safari/i.test(ua) && !/Chrome|Chromium|Android|Edg/i.test(ua);
  return isIOS || isSafari;
}

async function inlineNodeImages(
  node: HTMLElement
): Promise<Array<{ img: HTMLImageElement; prevSrc: string }>> {
  const imgs = Array.from(node.querySelectorAll('img'));
  const swaps: Array<{ img: HTMLImageElement; prevSrc: string }> = [];

  for (const img of imgs) {
    const rawAttr = img.getAttribute('src') ?? '';
    const resolvedSrc = img.currentSrc || img.src || rawAttr;
    if (!resolvedSrc || resolvedSrc.startsWith('data:')) {
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => undefined);
      }
      continue;
    }

    const dataUrl = await fetchImageAsDataUrl(resolvedSrc);
    if (!dataUrl) continue;

    swaps.push({ img, prevSrc: rawAttr });
    img.setAttribute('src', dataUrl);
    if (typeof img.decode === 'function') {
      await img.decode().catch(() => undefined);
    }
  }

  return swaps;
}

function isAbortError(err: unknown): boolean {
  return (
    (err instanceof DOMException && err.name === 'AbortError') ||
    (typeof err === 'object' &&
      err !== null &&
      'name' in err &&
      (err as { name?: unknown }).name === 'AbortError')
  );
}

export async function exportCardAsPng(
  node: HTMLElement,
  filename: string
): Promise<ExportResult> {
  const swaps = await inlineNodeImages(node);

  let blob: Blob | null = null;
  try {
    const options = {
      pixelRatio: 2,
      cacheBust: false,
      skipAutoScale: true,
      filter: (el: HTMLElement) =>
        !(el instanceof HTMLElement && el.dataset.exportIgnore === 'true'),
    };

    // WebKit / iOS Safari drops embedded images on the first foreignObject paint;
    // warming the SVG layer cache ensures the photo renders reliably in the saved PNG.
    if (isWebKitSafari()) {
      await toBlob(node, options);
      await toBlob(node, options);
    }

    blob = await toBlob(node, options);
  } finally {
    for (const { img, prevSrc } of swaps) {
      img.setAttribute('src', prevSrc);
    }
  }

  if (!blob) {
    throw new Error('Could not render summary card image.');
  }

  const file = new File([blob], filename, { type: 'image/png' });

  if (
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        files: [file],
        title: 'Love Wrapped Summary Card',
      });
      return 'shared';
    } catch (err) {
      if (isAbortError(err)) {
        return 'cancelled';
      }
      // Fall through to direct download if native share failed unexpectedly
    }
  }

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);

  return 'downloaded';
}
