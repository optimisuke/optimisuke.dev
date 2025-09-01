# ポートフォリオサイト

Naosuke Ito (@Optimisuke) のエンジニア向けポートフォリオサイトです。

## 特徴

- **背景アニメーション**: Processing風のflockingアルゴリズムによるインタラクティブなパーティクルアニメーション
- **シンプルなデザイン**: ミニマルで洗練されたUI
- **外部リンク**: SNSとポートフォリオサイトへの直接アクセス
- **レスポンシブ対応**: 様々な画面サイズに対応

## 技術スタック

- **フレームワーク**: Next.js 15.5.2 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **アニメーション**: p5.js
- **バンドラー**: Turbopack

## セットアップ

### 依存関係のインストール

```bash
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000) でサイトを確認できます。

### ビルド

```bash
npm run build
```

### 本番サーバーの起動

```bash
npm start
```

## ファイル構成

```
src/
├── app/
│   ├── page.tsx          # メインページ（名前、職業、外部リンク）
│   ├── layout.tsx        # 基本レイアウト
│   └── globals.css       # グローバルスタイル
└── components/
    └── FlockingSketch.tsx # p5.jsによるflockingアニメーション
```

## カスタマイズ

### アニメーションの調整

`src/components/FlockingSketch.tsx` でパラメータを変更できます：
- `boid数`: 初期値150個
- `maxSpeed`: 最大速度（デフォルト: 2）
- `maxForce`: 最大操舵力（デフォルト: 0.03）
- `desiredSeparation`: 分離距離（デフォルト: 25）
- `neighborDist`: 近隣距離（デフォルト: 50）

### 外部リンクの変更

`src/app/page.tsx` のリンクセクションを編集してください。

## デプロイ

### Vercel

```bash
npm run build
```

Vercelにプッシュするだけで自動デプロイされます。

### その他のプラットフォーム

静的サイトとしてビルドされるため、Netlify、GitHub Pages等でもホスト可能です。

## ライセンス

MIT License
