# Bun in Windows

TypeScriptモノレポ構成のWebアプリ

- 開発環境
    - OS: Windows
    - パッケージマネージャー: Bun
    - DB: Docker + PostgreSQL
- 本番環境
    - オンプレミス
    - OS: Linux
    - ランタイム: Node.js
    - DB: PostgreSQL

## 導入

Bunのインストール:
```powershell
irm bun.sh/install.ps1 | iex
```

インストールの確認:
```powershell
bun --version
```

Docker ComposeでPostgreSQLコンテナを起動:
```powershell
docker compose -f ./.devcontainer/compose.yaml up -d
```

依存関係のインストール:
```powershell
bun install
```

マイグレーションの生成・適用・シードを一括実行:
```powershell
bun db setup
```

## コマンド

リポジトリルートからパッケージ内のコマンドを実行できる:
```powershell
bun <package-name> <command-name>
```

## 開発

Dockerコンテナ起動:
```powershell
docker compose -f ./.devcontainer/compose.yaml up -d
```

`.env.example` を参考にしてリポジトリルートに `.env` を作成:
```
VITE_TEST=hello
VITE_DATABASE_URL=postgresql://postgres:postgres@localhost:5432/windows_bun
VITE_API_BASE_URL=http://localhost:5000
```

コンソールを3つ用意してそれぞれで実行:
```powershell
bun server dev
```

```powershell
bun server dev:dts
```

```powershell
bun client dev
```

## ディレクトリ構造

```
windows-bun/
├── .claude/
│   └── settings.json              # Claude Code権限設定
├── .devcontainer/
│   ├── compose.yaml               # Docker Compose設定
│   ├── devcontainer.json          # Dev Container設定
│   └── Dockerfile                 # コンテナイメージ定義
├── .github/
│   └── dependabot.yml             # 依存関係の自動更新設定
├── .vscode/
│   ├── extensions.json            # 推奨拡張機能
│   └── settings.json              # エディタ設定
├── packages/
│   ├── client/                    # フロントエンド (React + Vite)
│   ├── db/                        # データベース関連 (Drizzle ORM + PostgreSQL)
│   ├── server/                    # バックエンド (Hono + Vite)
│   └── shared/                    # ユーティリティ
├── scripts/
│   ├── check-bun-version.js       # Bunバージョン確認 (preinstall)
│   └── update-all-dependencies.js # 全パッケージ一括更新
├── .env.example                   # 環境変数のテンプレート
├── .gitattributes                 # Git設定ファイル（ファイルの扱い方）
├── .gitignore                     # Git設定ファイル（無視するファイル）
├── .npmrc                         # パッケージマネージャー設定ファイル
├── AGENTS.md                      # AIエージェント向けガイドライン
├── bun.lock                       # 依存関係のロックファイル
├── bunfig.toml                    # Bun設定
├── package.json                   # ワークスペース定義・共通スクリプト
└── README.md                      # このファイル
```

## 依存関係の管理

ワークスペースへのパッケージ追加:
```powershell
cd client
bun add <package>
cd ..
```

`devDependencies` として追加する場合:
```powershell
cd client
bun add -d <package>
cd ..
```

全ワークスペースのパッケージを一括更新:
```powershell
bun update:all
```
