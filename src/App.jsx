import { useEffect, useRef, useState } from 'react';
import PdfViewer from './components/PdfViewer.jsx';
import SelectionPopup from './components/SelectionPopup.jsx';
import ClipList from './components/ClipList.jsx';
import ClipTable from './components/ClipTable.jsx';
import { loadClips, saveClips } from './utils/storage.js';

export default function App() {
  const [pdfFile, setPdfFile] = useState(null); // 選択された PDF の File オブジェクト
  const [paperName, setPaperName] = useState('');
  const [clips, setClips] = useState(loadClips); // 起動時に localStorage から復元
  const [selection, setSelection] = useState(null); // ドラッグ選択中の情報
  const [view, setView] = useState('list'); // 'list' | 'table'
  const fileInputRef = useRef(null);

  // クリップが変わるたびに自動保存
  useEffect(() => {
    saveClips(clips);
  }, [clips]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPdfFile(file);
    // ファイル名(拡張子なし)を論文名の初期値にする
    setPaperName(file.name.replace(/\.pdf$/i, ''));
    setSelection(null);
  };

  // 分類ボタンが押された → クリップとして保存
  const handleSaveClip = (category) => {
    if (!selection) return;
    const newClip = {
      id: String(Date.now()),
      paperName,
      page: selection.page,
      category,
      text: selection.text,
      term: '',
      definition: '',
      usage: '',
      createdAt: new Date().toISOString(),
    };
    setClips((prev) => [newClip, ...prev]);
    setSelection(null);
    window.getSelection()?.removeAllRanges();
  };

  const handleUpdateClip = (id, patch) => {
    setClips((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const handleDeleteClip = (id) => {
    if (!window.confirm('このクリップを削除しますか？')) return;
    setClips((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📄 論文リーダー</h1>
        <button
          className="open-btn"
          onClick={() => fileInputRef.current?.click()}
        >
          PDFを開く
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/pdf"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
        <input
          className="paper-name"
          placeholder="論文名（CSVに記録されます）"
          value={paperName}
          onChange={(e) => setPaperName(e.target.value)}
        />
        <nav className="tabs">
          <button
            className={view === 'list' ? 'tab active' : 'tab'}
            onClick={() => setView('list')}
          >
            📋 クリップ一覧
          </button>
          <button
            className={view === 'table' ? 'tab active' : 'tab'}
            onClick={() => setView('table')}
          >
            📊 整理表
          </button>
        </nav>
      </header>

      <main className="app-main">
        <section className="pane pdf-pane">
          <PdfViewer file={pdfFile} onTextSelect={setSelection} />
        </section>
        <section className="pane side-pane">
          {view === 'list' ? (
            <ClipList
              clips={clips}
              onUpdate={handleUpdateClip}
              onDelete={handleDeleteClip}
            />
          ) : (
            <ClipTable clips={clips} onUpdate={handleUpdateClip} />
          )}
        </section>
      </main>

      <SelectionPopup selection={selection} onSave={handleSaveClip} />
    </div>
  );
}
