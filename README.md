# multi-capital-blog

人的資本と金融資産を、個人の暮らしや資産形成の視点から考えるブログです。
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
