import type { DogBarista } from '../data/dogs';
import type { MenuDish } from '../data/menu';

export interface ReceiptExportData {
  dish: MenuDish;
  dog: DogBarista;
  toppingsText: string;
  note: string;
  orderNumber: number;
  isGolden: boolean;
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function exportReceiptPng(data: ReceiptExportData): Promise<'shared' | 'downloaded'> {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D unsupported');

  const [dishImg, dogImg] = await Promise.all([
    loadImage(data.dish.sprite),
    loadImage(data.dog.sprite)
  ]);

  // Warm cream or Golden paper
  ctx.fillStyle = data.isGolden ? '#fffbeb' : '#fdf6ec';
  ctx.fillRect(0, 0, 900, 1200);

  // Outer card frame
  drawRoundedRect(ctx, 36, 36, 828, 1128, 36);
  ctx.fillStyle = data.isGolden ? '#fef3c7' : '#fffaf2';
  ctx.fill();
  ctx.lineWidth = data.isGolden ? 14 : 10;
  ctx.strokeStyle = data.isGolden ? '#d97706' : '#5c3d2e';
  ctx.stroke();

  // Header
  ctx.fillStyle = '#4a3222';
  ctx.font = 'bold 54px Fredoka, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText("Cole's Cafe", 450, 130);

  ctx.fillStyle = data.isGolden ? '#b45309' : '#785134';
  ctx.font = 'bold 26px Nunito, sans-serif';
  ctx.fillText(
    data.isGolden ? '★ GOLDEN TICKET VOUCHER ★' : `COMFORT RECEIPT #${String(data.orderNumber).padStart(2, '0')}`,
    450,
    180
  );

  // Polaroid illustration window
  drawRoundedRect(ctx, 90, 220, 720, 340, 28);
  ctx.fillStyle = data.isGolden ? '#fffbeb' : '#f6e6cf';
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#5c3d2e';
  ctx.stroke();

  if (dishImg) {
    ctx.drawImage(dishImg, 165, 245, 280, 280);
  }
  if (dogImg) {
    ctx.drawImage(dogImg, 465, 255, 265, 265);
  }

  // Dish Title & Meta
  ctx.fillStyle = '#4a3222';
  ctx.font = 'bold 42px Fredoka, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(data.dish.name, 450, 625);

  ctx.fillStyle = '#785134';
  ctx.font = 'bold 24px Nunito, sans-serif';
  ctx.fillText(`Prepared by ${data.dog.name} (${data.dog.breed})`, 450, 668);
  ctx.font = '22px Nunito, sans-serif';
  ctx.fillText(data.toppingsText, 450, 704);

  // Note Box
  drawRoundedRect(ctx, 90, 742, 720, 280, 24);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = data.isGolden ? '#f59e0b' : '#d6bfa3';
  ctx.stroke();

  // Wrap note text
  ctx.fillStyle = '#4a3222';
  ctx.font = 'italic 32px Georgia, serif';
  ctx.textAlign = 'center';
  const words = `"${data.note}"`.split(' ');
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > 630) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  const startY = 882 - ((lines.length - 1) * 44) / 2;
  lines.forEach((line, idx) => {
    ctx.fillText(line, 450, startY + idx * 44);
  });

  // Footer
  ctx.fillStyle = '#785134';
  ctx.font = 'bold 22px Nunito, sans-serif';
  const dateStr = new Date().toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
  ctx.fillText(`${dateStr}  ·  Made with love for Cole`, 450, 1096);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('Failed to encode PNG');

  const filename = `coles-cafe-${data.dish.id}.png`;
  const file = new File([blob], filename, { type: 'image/png' });

  // Try native mobile share sheet only on touch/mobile devices
  const isCoarsePointer =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;

  if (
    isCoarsePointer &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    typeof navigator.canShare === 'function' &&
    navigator.canShare({ files: [file] })
  ) {
    try {
      await navigator.share({
        title: "Cole's Cafe Keepsake",
        files: [file]
      });
      return 'shared';
    } catch {
      // User cancelled or share unsupported; fall back to download
    }
  }

  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  return 'downloaded';
}
