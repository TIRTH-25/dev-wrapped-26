import { toPng } from 'html-to-image';

export async function downloadWrapCard(
  node: HTMLElement,
  filename = 'dev-wrapped-2026.png',
  backgroundColor = '#000000'
) {
  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 3,
    backgroundColor, // Prevents blank/transparent white-on-white export
    skipAutoScale: true,
  });

  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  link.click();
}