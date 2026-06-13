// クリップ配列を CSV にしてダウンロードさせる。
// Excel で文字化けしないよう BOM 付き UTF-8 で出力する。
const HEADERS = [
  '用語',
  '定義',
  '分類',
  '抜粋（選択した文章）',
  '論文名',
  'ページ',
  '自分の研究への使い方',
  '保存日',
];

function escapeCell(value) {
  const s = String(value ?? '');
  return `"${s.replace(/"/g, '""')}"`;
}

export function downloadCsv(clips) {
  const rows = clips.map((c) => [
    c.term,
    c.definition,
    c.category,
    c.text,
    c.paperName,
    c.page,
    c.usage,
    c.createdAt ? c.createdAt.slice(0, 10) : '',
  ]);
  const lines = [HEADERS, ...rows].map((row) => row.map(escapeCell).join(','));
  // 先頭の '' には目に見えない BOM 文字 (U+FEFF) が入っている。消さないこと。
  const csv = '﻿' + lines.join('\r\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `論文クリップ_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}
