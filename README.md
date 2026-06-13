# 論文リーダー（卒研用 論文読解支援アプリ）

論文PDFを読みながら、重要な文章をドラッグ選択 → 分類して保存し、
卒論に再利用できる「整理表」として出力するためのローカルWebアプリです。

## 機能

1. PDFのアップロード（ローカルファイル選択）
2. PDF本文の表示（全ページ縦スクロール）
3. 文章のドラッグ選択
4. 選択文を「重要 / あとで読む / 定義 / 仮説 / 引用候補」に分類して保存
5. 用語・定義・論文名・ページ番号・自分の研究への使い方を表形式で整理
6. CSV出力（Excelでそのまま開ける BOM付きUTF-8）

## 技術構成

- Vite + React（フロントエンドのみ。サーバー不要）
- react-pdf（pdf.js）で PDF 表示
- 保存先はブラウザの localStorage
  - クリップ（選択文＋メモ）はブラウザを閉じても残ります
  - PDFファイル自体は保存されないため、開くたびに選び直してください

## 起動方法（ローカル）

```
cd paper-reader
npm install        # 初回のみ
npm run dev        # → http://localhost:5173 をブラウザで開く
```

## ビルド（本番用）

```
npm run build      # dist/ に静的ファイルを生成
npm run preview    # ビルド結果をローカルで確認（http://localhost:4173）
```

`dist/` の中身は、サーバー処理が一切ない純粋な静的ファイル（HTML / JS / CSS）です。
そのため Vercel・Netlify・GitHub Pages などの静的ホスティングにそのまま載せられます。

## 使い方

1. 「PDFを開く」で論文PDFを選ぶ（論文名はファイル名から自動入力、編集可）
2. 本文をドラッグ選択 → 出てきたボタンで分類を選ぶ → 保存される
3. 右側「クリップ一覧」で用語・定義・使い方を記入
4. 「整理表」タブで一覧を確認し「CSVダウンロード」

## ファイル構成

```
src/
├── main.jsx                … Reactの起動点
├── App.jsx                 … 全体レイアウト・状態管理
├── App.css                 … スタイル
├── components/
│   ├── PdfViewer.jsx       … PDF表示＋選択検知
│   ├── SelectionPopup.jsx  … 分類ボタンのポップアップ
│   ├── ClipList.jsx        … クリップ一覧（編集カード）
│   └── ClipTable.jsx       … 整理表＋CSV出力
└── utils/
    ├── storage.js          … localStorage 読み書き
    └── csv.js              … CSV生成・ダウンロード
```

## デプロイ構成（サーバーレス）

このアプリは **バックエンド・AI API・データベースを一切持ちません**。
すべての処理がブラウザ内で完結し、データは各ユーザーのブラウザの localStorage にのみ保存されます。

| 項目 | 内容 |
|------|------|
| サーバー処理 | なし（静的ファイル配信のみ） |
| データ保存先 | 各ユーザーのブラウザ（localStorage） |
| ユーザー間のデータ共有 | なし（ブラウザごとに独立） |
| 環境変数・秘密鍵 | 不要 |

そのため Vercel では「ビルドして `dist/` を配信するだけ」のシンプルな構成になります。
リポジトリ同梱の `vercel.json` で framework / build / output を明示済みですが、
Vercel は Vite を自動検出するため、設定なしでもそのまま動きます。

## GitHub に上げて Vercel で公開する手順

### 1. GitHub にリポジトリを作成して push

`paper-reader/` フォルダ内で以下を実行します（`node_modules` と `dist` は `.gitignore` 済みなので上がりません）。

```
cd paper-reader
git init
git add .
git commit -m "Initial commit: paper reader MVP"

# GitHub で空のリポジトリ（例: paper-reader）を作成しておき、その URL を指定
git branch -M main
git remote add origin https://github.com/<あなたのユーザー名>/paper-reader.git
git push -u origin main
```

> GitHub CLI（`gh`）がある場合は、上の remote 追加〜push を
> `gh repo create paper-reader --public --source=. --push` の1行で代替できます。

### 2. Vercel にインポートして公開

1. <https://vercel.com> にアクセスし、GitHub アカウントでログイン
2. 「**Add New… → Project**」をクリック
3. 先ほど push した `paper-reader` リポジトリを「**Import**」
4. 設定はデフォルトのまま（Vercel が Vite を自動検出します）
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. 「**Deploy**」をクリック → 数十秒で `https://<プロジェクト名>.vercel.app` が発行されます

以降は `git push` するたびに Vercel が自動で再ビルド・再デプロイします。

### 補足

- **データはユーザーごとにブラウザ内**なので、公開URLを共有しても各自のクリップが混ざることはありません。
- 別のPC・別ブラウザではデータは引き継がれません（localStorage の仕様）。CSV出力でバックアップ・移行してください。
- ルーティングは単一ページ（タブ切替）のみなので、SPA用の rewrite 設定は不要です。

## 今後の拡張アイデア

- FastAPI バックエンドを追加して PDF 自体・複数PCでのデータ共有に対応
- BibTeX 連携（引用候補から参考文献リスト生成）
- ハイライト位置の PDF 上への復元表示
