# multi-capital-blog

経済資本・人的資本・社会関係資本など、人生を支える複数の資本を多角的に考察するブログです。
ライト／ダークモードの切り替えにも対応しています。

## 開発環境

- Node.js 26.x以上
- npm

```bash
npm ci
npm run dev
```

トップページは http://localhost:3000 です。記事ページは http://localhost:3000/articles/human-capital-investing で確認できます。

## 検証

```bash
npm test
npm run lint
npm run build
```

## 構成

- `src/app/page.tsx` - ブログトップと記事一覧
- `src/app/articles/` - 記事ページ
- `src/app/components/Header.tsx` - サイト共通ヘッダー
- `__tests__/` - ページ表示のテスト
