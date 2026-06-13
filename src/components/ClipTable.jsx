import { downloadCsv } from '../utils/csv.js';
import { CATEGORIES } from './SelectionPopup.jsx';

/**
 * 卒論で使うための整理表。セルを直接編集でき、CSV としてダウンロードできる。
 */
export default function ClipTable({ clips, onUpdate }) {
  return (
    <div className="clip-table-wrap">
      <div className="list-toolbar">
        <span className="count">{clips.length} 件</span>
        <button
          className="csv-btn"
          onClick={() => downloadCsv(clips)}
          disabled={clips.length === 0}
        >
          ⬇ CSVダウンロード
        </button>
      </div>

      <table className="clip-table">
        <thead>
          <tr>
            <th>用語</th>
            <th>定義</th>
            <th>分類</th>
            <th>抜粋</th>
            <th>論文名</th>
            <th>頁</th>
            <th>自分の研究への使い方</th>
          </tr>
        </thead>
        <tbody>
          {clips.map((clip) => (
            <tr key={clip.id}>
              <td>
                <input
                  value={clip.term}
                  onChange={(e) => onUpdate(clip.id, { term: e.target.value })}
                />
              </td>
              <td>
                <input
                  value={clip.definition}
                  onChange={(e) =>
                    onUpdate(clip.id, { definition: e.target.value })
                  }
                />
              </td>
              <td>
                <select
                  value={clip.category}
                  onChange={(e) =>
                    onUpdate(clip.id, { category: e.target.value })
                  }
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.name}>{c.name}</option>
                  ))}
                </select>
              </td>
              <td className="excerpt" title={clip.text}>
                {clip.text}
              </td>
              <td>{clip.paperName}</td>
              <td>{clip.page || '?'}</td>
              <td>
                <input
                  value={clip.usage}
                  onChange={(e) => onUpdate(clip.id, { usage: e.target.value })}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {clips.length === 0 && (
        <p className="empty">クリップを保存するとここに表が作られます。</p>
      )}
    </div>
  );
}
