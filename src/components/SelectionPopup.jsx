export const CATEGORIES = [
  { name: '重要', color: '#e5484d' },
  { name: 'あとで読む', color: '#0091ff' },
  { name: '定義', color: '#30a46c' },
  { name: '仮説', color: '#8e4ec6' },
  { name: '引用候補', color: '#f76b15' },
];

/**
 * ドラッグ選択した位置の下に出る分類ボタンのポップアップ。
 * selection = { text, page, x, y } （x, y は画面座標）
 */
export default function SelectionPopup({ selection, onSave }) {
  if (!selection) return null;

  return (
    <div
      className="selection-popup"
      style={{ left: selection.x, top: selection.y + 8 }}
      // ボタンを押す瞬間に選択が解除されないよう mousedown を止める
      onMouseDown={(e) => e.preventDefault()}
    >
      {CATEGORIES.map((cat) => (
        <button
          key={cat.name}
          className="popup-btn"
          style={{ background: cat.color }}
          onClick={() => onSave(cat.name)}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
}
