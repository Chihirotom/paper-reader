// localStorage への保存・読み出し。
// キー1つに全クリップを JSON 配列で保存するシンプルな方式。
const STORAGE_KEY = 'paper-reader-clips';

export function loadClips() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveClips(clips) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(clips));
}
