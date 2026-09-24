import jsPDF from 'jspdf';
import { ptsansRegularBase64 } from './fonts/ptsans';

export interface MemoItem {
  title: string;
  icon: string;
  description: string;
}

const COLORS = {
  bgDark: [17, 21, 28] as [number, number, number],
  primary: [0, 209, 255] as [number, number, number],
  textMuted: [160, 170, 181] as [number, number, number],
  textMain: [255, 255, 255] as [number, number, number],
};

const registerCyrillicFont = (doc: jsPDF) => {
  doc.addFileToVFS('PTSans-Regular.ttf', ptsansRegularBase64);
  doc.addFont('PTSans-Regular.ttf', 'PTSans', 'normal');
};

const svgToPng = async (svgUrl: string, size = 64): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Canvas context not available'));
        return;
      }
      ctx.drawImage(img, 0, 0, size, size);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = reject;
    img.src = svgUrl;
  });
};

const paintBackground = (doc: jsPDF) => {
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFillColor(...COLORS.bgDark);
  doc.rect(0, 0, pageWidth, pageHeight, 'F');
};

export const downloadMemoPdf = async (items: MemoItem[]) => {
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
    orientation: 'portrait',
  });

  registerCyrillicFont(doc);
  doc.setFont('PTSans', 'normal');

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;

  paintBackground(doc);

  doc.setFillColor(28, 34, 43);
  doc.rect(0, 0, pageWidth, 30, 'F');

  doc.setTextColor(...COLORS.primary);
  doc.setFontSize(16);
  doc.setFont('PTSans', 'normal');
  doc.text('Памятка по цифровой безопасности', margin, 14);

  doc.setTextColor(...COLORS.textMuted);
  doc.setFontSize(10);
  doc.text(
    'Музей криптографии «Ключ к доверию. Безопасность в эпоху высоких технологий»',
    margin,
    21
  );

  let y = 42;
  const iconSize = 10;
  const gap = 6;
  const textWidth = contentWidth - iconSize - gap;

  for (const item of items) {
    let iconPng = '';
    try {
      iconPng = await svgToPng(item.icon, 64);
    } catch {
      iconPng = '';
    }

    if (iconPng) {
      doc.addImage(iconPng, 'PNG', margin, y, iconSize, iconSize, undefined, 'FAST');
    }

    doc.setTextColor(...COLORS.primary);
    doc.setFontSize(12);
    doc.setFont('PTSans', 'normal');
    const titleLines = doc.splitTextToSize(item.title, textWidth);
    doc.text(titleLines, margin + iconSize + gap, y + 4);

    doc.setTextColor(...COLORS.textMuted);
    doc.setFontSize(10);
    doc.setFont('PTSans', 'normal');
    const descLines = doc.splitTextToSize(item.description, textWidth);
    doc.text(
      descLines,
      margin + iconSize + gap,
      y + 4 + titleLines.length * 5 + 1
    );

    const blockHeight =
      4 + titleLines.length * 5 + 1 + descLines.length * 4 + 4;

    y += Math.max(blockHeight, iconSize + 4) + 6;

    if (y > pageHeight - 30) {
      doc.addPage();
      paintBackground(doc);
      registerCyrillicFont(doc);
      doc.setFont('PTSans', 'normal');
      y = 20;
    }
  }

  const pageCount = doc.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setTextColor(...COLORS.textMuted);
    doc.setFontSize(8);
    doc.setFont('PTSans', 'normal');
    doc.text(
      `Музей криптографии | стр. ${i} из ${pageCount}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    );
  }

  doc.save('memo-crypto-security.pdf');
};