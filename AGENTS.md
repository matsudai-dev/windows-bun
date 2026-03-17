## 概要

## コーディング規約

### 全般
- `any` と Non-Null Assertion `!` の使用禁止
- 配列の型定義には `[]` ではなく `Array<>` を使用
- オブジェクトの型定義には `interface` を使用
    - ユニオン型など `interface` では実現できないものは `type` を使用
- ファイル名とディレクトリ名は kebab-case
- コンポーネント名は PascalCase
- 変数名や関数名は camelCase
- インデントはタブスペースを使用
- 純粋関数を意識
- 宣言的プログラミングを意識
- 早期リターンを意識

### 環境変数の編集
- `.env.example` を編集したあと私に `.env` の編集を依頼する
- ビルド時に埋め込むものは `VITE_` プレフィックスを付ける
    - 各パッケージの `src/vite-env.d.ts` に追記する
    - 毎回 `import.meta.env.VITE_...` を使ってビルド時にすべて定数として埋め込まれるのを避けるため、各パッケージの `src/consts.ts` で1回だけ記述し、各コードではそれを参照する

### client/
- React SPA + Vite
- スタイルは Tailwind CSS のみ使用
- サーバーコンポーネントは使用せず Hono RPC を使用

### server/
- Hono + Vite
- RESTful命名
- ファイルベースルーティング
    - 各ファイル内ではURLパスを `"/"` で統一し `src/index.ts` に追記する段階でURLパスを指定
- 外部に公開しないため、エラー時は `return c.body(null, 4xx/5xx)` で統一

### db/
- Drizzle + Vite

### shared/
- `client/` `server/` どちらでも動作するユーティリティ

## Issue対応ワークフロー

1. 対象issueの内容を `gh issue view {n}` で確認
2. `git checkout -b issue/#{n}` でブランチを作成してチェックアウト
3. 以下のルールに従って実装または修正を実施:
    - 作業対象パッケージの `README.md` を必ず最初に読む
    - コミットメッセージは `feat: {変更内容} #n` や `fix: {変更内容} #n` の形式にする
4. 変更した各パッケージの `bun run <package-name> check` がパスすることを確認
5. 以下のルールに従ってPRを作成:
    - issueが自動クローズするように `Closes #{n}` を書く
    - 変更内容の概要を書く
    - `gh pr create --title "[#{n}] {issueタイトル}" --body "..."`
