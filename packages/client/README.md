# @windows-bun/client

React + Vite

## スクリプト (すべてリポジトリルートで実行)

開発サーバーの起動:
```powershell
bun client dev
```

ビルド:
```powershell
bun client build
```

## ディレクトリ構造

```
src/
├── main.tsx             # エントリーポイント
├── App.tsx              # ルーティング定義
├── consts.ts            # 定数
├── vite-env.d.ts        # Vite型定義
├── pages/
│   ├── Home.tsx
│   └── Bun.tsx
└── utils/
    └── api-client.ts    # 型安全なAPIクライアント ( @windows-bun/server の型を参照)
```
