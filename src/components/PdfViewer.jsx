import { useCallback, useRef, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/TextLayer.css';
import 'react-pdf/dist/Page/AnnotationLayer.css';

// pdf.js は重い処理を Web Worker で行う。Vite ではこの書き方で worker を読み込める。
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

const PAGE_WIDTH = 760; // PDF 1ページの表示幅(px)

/**
 * PDF を全ページ縦に並べて表示し、文章のドラッグ選択を検知する。
 * 選択が起きたら onTextSelect({ text, page, x, y }) を呼ぶ。
 */
export default function PdfViewer({ file, onTextSelect }) {
  const [numPages, setNumPages] = useState(0);
  const containerRef = useRef(null);

  const handleMouseUp = useCallback(() => {
    const selection = window.getSelection();
    const text = selection ? selection.toString().trim() : '';
    if (!text) {
      onTextSelect(null); // 何もない所をクリック → ポップアップを閉じる
      return;
    }

    // 選択開始位置から、どのページ上の選択かを調べる
    // (react-pdf は各ページに data-page-number 属性を付けてくれる)
    let node = selection.anchorNode;
    if (node && node.nodeType === Node.TEXT_NODE) node = node.parentElement;
    const pageEl = node ? node.closest('.react-pdf__Page') : null;
    const page = pageEl ? Number(pageEl.dataset.pageNumber) : 0;

    // 選択範囲の画面上の位置（ポップアップ表示用）
    const rect = selection.getRangeAt(0).getBoundingClientRect();
    onTextSelect({
      text,
      page,
      x: rect.left + rect.width / 2,
      y: rect.bottom,
    });
  }, [onTextSelect]);

  if (!file) {
    return (
      <div className="pdf-placeholder">
        <p>📄 上の「PDFを開く」ボタンから論文を選んでください</p>
        <p className="hint">
          表示された本文をドラッグ選択すると、分類して保存できます
        </p>
      </div>
    );
  }

  return (
    <div className="pdf-container" ref={containerRef} onMouseUp={handleMouseUp}>
      <Document
        file={file}
        onLoadSuccess={({ numPages: n }) => setNumPages(n)}
        loading={<p className="pdf-loading">PDFを読み込み中…</p>}
        error={<p className="pdf-loading">PDFを読み込めませんでした</p>}
      >
        {Array.from({ length: numPages }, (_, i) => (
          <Page
            key={i + 1}
            pageNumber={i + 1}
            width={PAGE_WIDTH}
            renderAnnotationLayer={false}
          />
        ))}
      </Document>
    </div>
  );
}
