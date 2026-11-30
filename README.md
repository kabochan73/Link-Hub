# LinkHub

増えすぎたブックマークを、カテゴリーごとにまとめて管理するWebアプリです。

🔗 **本番環境**: https://app-production-98527085.up.railway.app

## 課題・コンセプト

Chromeのブックマークバーは登録できる数に限りがあり、ブックマークが増えすぎると表示しきれなくなります。LinkHubは、個別のリンクではなく「カテゴリーページ」だけをブックマークバーに登録することで、この問題を解決します。

1. LinkHub上でカテゴリーを作成し(例: 「料理」「技術記事」など)、リンクを登録する
2. Chromeのブックマークバーには、LinkHubの各カテゴリーページのURLだけを登録する
3. 普段は「Chromeブックマークバー → カテゴリーページ → リンク一覧」という流れで目的のページへアクセスする

## 主な機能

- ユーザー登録・ログイン・ログアウト(名前+パスワード)
- カテゴリーの作成・編集・削除
- カテゴリーに紐づくリンクの作成・編集・削除
- カテゴリー/リンクは本人のみ閲覧・操作可能(他ユーザーのデータへはアクセス不可)

## 技術スタック

- バックエンド: Laravel 13 (PHP 8.5)
- フロントエンド: Inertia.js v3 + React 19 (TypeScript) + Tailwind CSS v4
- DB: PostgreSQL
- ローカル開発環境: Laravel Sail (Docker)
- テスト: PHPUnit
- デプロイ: Railway(Dockerビルド、GitHub連携による自動デプロイ)
- CI: GitHub Actions(テスト・コードスタイルチェック)

## ローカル開発

```bash
composer install
./vendor/bin/sail up -d
./vendor/bin/sail artisan migrate
./vendor/bin/sail npm install
./vendor/bin/sail npm run dev
```

`http://localhost` でアクセスできます。

## テスト

```bash
./vendor/bin/sail artisan test
```

## ドキュメント

企画・要件定義・基本設計・データベース設計・実装タスクなどは [`docs/`](docs/) 配下にまとめています。

## 開発について

個人開発(ハッカソン)。
