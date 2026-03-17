# @windows-bun/db

Drizzle ORM + PostgreSQL

## スクリプト(すべてリポジトリルートで実行)

マイグレーションファイルの生成:
```powershell
bun db generate
```

マイグレーションの適用:
```powershell
bun db migrate
```

シードデータの投入:
```powershell
bun db seed
```

マイグレーションの生成・適用・シードを一括実行:
```powershell
bun db setup
```

Drizzle Studio の起動:
```powershell
bun db studio
```

## ディレクトリ構造

```
drizzle/             # マイグレーションファイル (自動生成)
src/
├── schema.ts        # テーブル定義
├── client.ts        # DBクライアント (シングルトン)
├── consts.ts        # 定数
├── seeds/
│   └── birds.ts     # 鳥類テーブルの初期データ
└── scripts/
    └── seed.ts      # DB初期データ登録スクリプト
drizzle.config.ts    # Drizzle Kit 設定
```
