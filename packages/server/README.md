# @windows-bun/server

Hono + Vite

## スクリプト (すべてリポジトリルートで実行)

開発サーバーの起動:
```powershell
bun server dev
```

型定義ファイルの生成 (ウォッチモード):
```powershell
bun server dev:dts
```

ビルド:
```powershell
bun server build
```

## ディレクトリ構造

```
src/
├── index.ts             # Honoアプリケーション本体
├── consts.ts            # 定数
├── server-node.ts       # Node.js用エントリーポイント
├── server-vite.ts       # Vite用エントリーポイント
├── routes/
│   ├── index.ts
│   └── api/v1/bun/
│       └── index.ts
└── typegen/             # 型定義ファイル (自動生成)
```
