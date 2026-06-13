import { useState } from 'react';
import { CATEGORIES } from './SelectionPopup.jsx';

const categoryColor = (name) =>
  CATEGORIES.find((c) => c.name === name)?.color ?? '#888';

/**
 * 保存済みクリップをカード形式で表示し、メモ欄をその場で編集できる。
 */
export default function ClipList({ clips, onUpdate, onDelete }) {
  const [filter, setFilter] = useState('すべて');

  const shown =
    filter === 'すべて' ? clips : clips.filter((c) => c.category === filter);

  return (
    <div className="clip-list">
      <div className="list-toolbar">
        <label>
          分類フィルタ:{' '}
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>すべて</option>
            {CATEGORIES.map((c) => (
              <option key={c.name}>{c.name}</option>
            ))}
          </select>
        </label>
        <span className="count">{shown.length} 件</span>
      </div>

      {shown.length === 0 && (
        <p className="empty">
          まだクリップがありません。PDFの文章をドラッグ選択して分類ボタンを押すと、ここに保存されます。
        </p>
      )}

      {shown.map((clip) => (
        <div className="clip-card" key={clip.id}>
          <div className="clip-head">
            <span
              className="badge"
              style={{ background: categoryColor(clip.category) }}
            >
              {clip.category}
            </span>
            <span className="meta">
              {clip.paperName} / p.{clip.page || '?'}
            </span>
            <button
              className="delete-btn"
              title="削除"
              onClick={() => onDelete(clip.id)}
            >
              🗑
            </button>
          </div>

          <blockquote className="clip-text">{clip.text}</blockquote>

          <div className="clip-fields">
            <input
              placeholder="用語（例: Self-Attention）"
              value={clip.term}
              onChange={(e) => onUpdate(clip.id, { term: e.target.value })}
            />
            <input
              placeholder="定義・意味"
              value={clip.definition}
              onChange={(e) =>
                onUpdate(clip.id, { definition: e.target.value })
              }
            />
            <textarea
              placeholder="自分の研究への使い方（例: 第2章の関連研究で引用する）"
              rows={2}
              value={clip.usage}
              onChange={(e) => onUpdate(clip.id, { usage: e.target.value })}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
