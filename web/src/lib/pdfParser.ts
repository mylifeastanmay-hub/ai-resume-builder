import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PositionedTextItem {
  str: string;
  x: number;
  y: number;
}

export interface ParsedResumeFile {
  text: string;
  pageCount: number;
  fileName: string;
  fileType: 'pdf' | 'text';
}

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

function groupItemsIntoLines(items: PositionedTextItem[]): string[] {
  if (items.length === 0) return [];

  // Sort top-to-bottom (PDF y increases upward), then left-to-right
  const sorted = [...items].sort((a, b) => {
    const yDiff = Math.abs(b.y - a.y);
    if (yDiff > 3.5) {
      return b.y - a.y;
    }
    return a.x - b.x;
  });

  const lines: PositionedTextItem[][] = [];
  for (const item of sorted) {
    const currentLine = lines[lines.length - 1];
    if (!currentLine) {
      lines.push([item]);
      continue;
    }
    const avgY = currentLine.reduce((sum, part) => sum + part.y, 0) / currentLine.length;
    if (Math.abs(item.y - avgY) <= 3.5) {
      currentLine.push(item);
    } else {
      lines.push([item]);
    }
  }

  return lines
    .map((line) => {
      const ordered = line.sort((a, b) => a.x - b.x);
      return ordered
        .map((item) => item.str)
        .join(' ')
        .replace(/\s+/g, ' ')
        .trim();
    })
    .filter((line) => line.length > 0);
}

export async function parseResumeFile(file: File): Promise<ParsedResumeFile> {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error('File exceeds the 10 MB limit. Please upload a smaller PDF or TXT file.');
  }

  const lowerName = file.name.toLowerCase();
  const isPdf = file.type === 'application/pdf' || lowerName.endsWith('.pdf');
  const isText =
    file.type.startsWith('text/') || lowerName.endsWith('.txt') || lowerName.endsWith('.md');

  if (!isPdf && !isText) {
    throw new Error('Unsupported format. Upload a .pdf, .txt, or .md resume file.');
  }

  if (isText) {
    const text = (await file.text()).replace(/\r\n/g, '\n').trim();
    if (!text) {
      throw new Error('The uploaded text file appears to be empty.');
    }
    return {
      text,
      pageCount: Math.max(1, Math.round(text.split(/\s+/).length / 450)),
      fileName: file.name,
      fileType: 'text',
    };
  }

  let pdfDocument: pdfjsLib.PDFDocumentProxy | null = null;
  try {
    const buffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({
      data: new Uint8Array(buffer),
      useSystemFonts: true,
    });
    pdfDocument = await loadingTask.promise;

    const pageTexts: string[] = [];
    for (let pageNum = 1; pageNum <= pdfDocument.numPages; pageNum += 1) {
      const page = await pdfDocument.getPage(pageNum);
      const textContent = await page.getTextContent();
      const positioned: PositionedTextItem[] = [];

      for (const rawItem of textContent.items) {
        if ('str' in rawItem && typeof rawItem.str === 'string' && rawItem.str.trim()) {
          const transform = Array.isArray(rawItem.transform) ? rawItem.transform : [1, 0, 0, 1, 0, 0];
          positioned.push({
            str: rawItem.str,
            x: Number(transform[4]) || 0,
            y: Number(transform[5]) || 0,
          });
        }
      }

      const lines = groupItemsIntoLines(positioned);
      if (lines.length > 0) {
        pageTexts.push(lines.join('\n'));
      }
    }

    const fullText = pageTexts.join('\n\n').trim();
    if (!fullText) {
      throw new Error(
        'No selectable text found in this PDF. It may be scanned/image-only. Try pasting text directly.'
      );
    }

    return {
      text: fullText,
      pageCount: pdfDocument.numPages,
      fileName: file.name,
      fileType: 'pdf',
    };
  } catch (err) {
    if (err instanceof Error && err.message.startsWith('No selectable text')) {
      throw err;
    }
    throw new Error(
      err instanceof Error
        ? `Unable to parse PDF: ${err.message}`
        : 'Unable to parse PDF file. Try exporting a clean text-based PDF or pasting raw text.'
    );
  } finally {
    if (pdfDocument) {
      await pdfDocument.destroy().catch(() => undefined);
    }
  }
}
