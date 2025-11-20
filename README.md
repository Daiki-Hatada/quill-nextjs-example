# Editor & Preview

Next.js 14とQuill 2.0を使用したリアルタイムリッチテキストエディタ＆プレビューアプリケーション

モダンなReactのベストプラクティスに基づき、Server ComponentsとClient Componentsを適切に分離し、Quillエディタを直接統合した高性能なエディタシステムです。

## 技術スタック

- **Next.js 14.2** - React フレームワーク（App Router）
- **React 18.3** - UIライブラリ
- **TypeScript 5.5** - 型安全性とIDE補完
- **Quill 2.0.2** - リッチテキストエディタ（react-quillラッパー不使用）
- **Biome 1.9** - 高速リンター・フォーマッター（ESLint/Prettier代替）
- **CSS Modules** - スコープ付きスタイリング（Tailwind不使用）
- **pnpm** - 高速で効率的なパッケージマネージャー

## 主要機能

### エディタ機能
- **見出し**: H1、H2、H3の3段階
- **テキスト装飾**: 太字、イタリック、下線、取り消し線
- **リスト**: 順序付きリスト、箇条書き
- **カラー**: テキストカラー、背景色のカスタマイズ
- **配置**: 左揃え、中央揃え、右揃え、両端揃え
- **メディア**: リンク、画像の挿入
- **クリーンアップ**: フォーマットのクリア機能

### アプリケーション機能
- **リアルタイムプレビュー**: エディタの変更を即座に反映
- **レスポンシブデザイン**: モバイル、タブレット、デスクトップ対応
- **分割レイアウト**: エディタとプレビューの並列表示
- **クリーンなUI**: ミニマルで使いやすいインターフェース

## アーキテクチャの特徴

### 1. Quillの直接統合
react-quillラッパーライブラリを使用せず、Quill公式ライブラリを直接Reactに統合しています。

**メリット:**
- 最新のQuill 2.0の機能をフルに活用
- ラッパーライブラリの更新遅延やバグを回避
- より細かい制御とカスタマイズが可能
- バンドルサイズの削減

**実装のポイント:**
- `useEffect`内でQuillインスタンスを管理
- `useRef`でQuillインスタンスとDOM要素を参照
- イベントリスナーの適切なクリーンアップ

### 2. 動的インポート（Dynamic Import）
Next.jsのSSR（Server-Side Rendering）環境でQuillを使用するため、クライアントサイドでの動的インポートを実装しています。

```typescript
import('quill').then((QuillModule) => {
  const Quill = QuillModule.default;
  // Quillインスタンス初期化
});
```

**理由:**
- QuillはブラウザのDOM APIに依存しているため、サーバーサイドでは実行不可
- `'use client'`ディレクティブとの組み合わせでクライアントサイドのみで実行
- ハイドレーションエラーの防止

### 3. 状態管理パターン
シンプルなReact状態管理で、複雑なstate管理ライブラリを使用していません。

**データフロー:**
```
page.tsx (親コンポーネント)
  ↓ [useState]
  ├─→ Editor (子) - value/onChange props
  └─→ Preview (子) - content prop
```

**実装の工夫:**
- `onChangeRef`を使用してコールバック参照を最新に保つ
- 無限ループを防ぐための条件付き更新
- 外部からのvalue変更にも対応

### 4. 型安全性
TypeScriptによる完全な型定義で、開発時のエラーを防止します。

```typescript
type EditorProps = {
  value: string;
  onChange: (value: string) => void;
}
```

### 5. CSS Modulesによるスタイリング
コンポーネントスコープのCSSでスタイルの衝突を防止し、保守性を向上させています。

**メリット:**
- クラス名の自動スコープ化
- Tailwindなしでシンプルな構成
- 従来のCSSスキルがそのまま活用可能

### 6. 相対パスインポート
tsconfig.jsonのpathsエイリアス（`@/`, `~/`など）を使用せず、シンプルな相対パスを採用しています。

**メリット:**
- 設定ファイルの複雑さを削減
- IDEのインポート補完が確実に動作
- モジュールの依存関係が明確

## セットアップ

### 前提条件
- **Node.js**: 20.x以上
- **pnpm**: 8.x以上（未インストールの場合: `npm install -g pnpm`）

### インストール手順

1. **リポジトリのクローン:**
```bash
git clone <repository-url>
cd editor-test
```

2. **依存関係のインストール:**
```bash
pnpm install
```

3. **開発サーバーの起動:**
```bash
pnpm dev
```

4. **ブラウザでアクセス:**
```
http://localhost:3000
```

## 利用可能なスクリプト

| コマンド | 説明 |
|---------|------|
| `pnpm dev` | 開発サーバーを起動（ホットリロード有効） |
| `pnpm build` | 本番用にアプリケーションをビルド |
| `pnpm start` | ビルド済みアプリケーションを起動 |
| `pnpm lint` | Biomeでコードをチェック（読み取り専用） |
| `pnpm format` | Biomeでコードをフォーマット（書き込み） |
| `pnpm check` | リント + フォーマットを実行して自動修正 |

## 開発ワークフロー

### 1. 開発環境での作業
```bash
# 開発サーバーを起動
pnpm dev

# 別のターミナルでコード品質チェック
pnpm check
```

### 2. コミット前のチェック
```bash
# コードの品質を確認・修正
pnpm check

# TypeScriptの型チェック
pnpm build
```

### 3. 本番デプロイ
```bash
# 本番ビルド
pnpm build

# ビルドしたアプリケーションをテスト
pnpm start
```

## プロジェクト構造

```
editor-test/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx                # ルートレイアウト（メタデータ、フォント設定）
│   │   ├── page.tsx                  # メインページ（'use client'、状態管理）
│   │   ├── page.module.css           # ページレイアウトスタイル
│   │   └── globals.css               # グローバルスタイル（リセット、変数）
│   │
│   ├── components/                   # 再利用可能なコンポーネント
│   │   ├── Editor.tsx                # Quillエディタラッパー（Client Component）
│   │   ├── Editor.module.css         # エディタコンポーネントスタイル
│   │   ├── Preview.tsx               # HTMLプレビューコンポーネント
│   │   └── Preview.module.css        # プレビューコンポーネントスタイル
│   │
│   └── types/                        # TypeScript型定義（削除済み）
│       └── css.d.ts                  # CSS Modules型定義（削除済み）
│
├── public/                           # 静的アセット
│
├── node_modules/                     # 依存パッケージ（pnpm管理）
│
├── .next/                            # Next.jsビルド出力（.gitignore対象）
│
├── package.json                      # プロジェクト設定、依存関係
├── pnpm-lock.yaml                    # pnpmロックファイル
├── tsconfig.json                     # TypeScript設定
├── next.config.js                    # Next.js設定
├── biome.json                        # Biome設定（リント、フォーマット）
└── README.md                         # プロジェクトドキュメント
```

### ディレクトリ説明

#### `src/app/`
Next.js 14のApp Routerを使用したアプリケーションのルート。ファイルベースのルーティングを採用。

- **layout.tsx**: HTML構造、メタデータ、共通レイアウトを定義
- **page.tsx**: ホームページコンポーネント、エディタとプレビューの状態管理
- **globals.css**: CSSリセット、カスタムプロパティ、グローバルスタイル

#### `src/components/`
再利用可能なUIコンポーネント。各コンポーネントは対応するCSS Modulesを持つ。

- **Editor.tsx**: Quillエディタの統合、動的インポート、イベント処理
- **Preview.tsx**: HTML出力のレンダリング、XSS対策の検討が必要

## コンポーネント詳細

### Editor コンポーネント

**責務:**
- Quillエディタの初期化と管理
- テキスト変更のハンドリング
- 外部からのvalue更新への対応

**主要な実装:**
```typescript
// 動的インポートでSSRエラーを回避
import('quill').then((QuillModule) => {
  const Quill = QuillModule.default;
  const quill = new Quill(element, options);
});

// コールバック参照を最新に保つ
const onChangeRef = useRef(onChange);
useEffect(() => {
  onChangeRef.current = onChange;
}, [onChange]);
```

**Quill設定:**
- **テーマ**: Snow（ツールバー付きの標準テーマ）
- **モジュール**: 豊富なツールバーオプション
- **フォーマット**: 14種類のテキストフォーマットをサポート

### Preview コンポーネント

**責務:**
- Quillが生成したHTMLの表示
- Quillのスタイルを継承したプレビュー

**セキュリティに関する注意:**
`dangerouslySetInnerHTML`を使用しているため、信頼できないソースからのHTMLには使用しないこと。

## 技術的詳細

### Quillイベントハンドリング

Quillは`text-change`イベントを発火し、エディタの内容が変更されるたびに親コンポーネントに通知します。

```typescript
quill.on('text-change', () => {
  const html = quill.root.innerHTML;
  onChangeRef.current(html);
});
```

### ハイドレーションエラーの回避

Server-Side RenderingとClient-Side Renderingで異なる内容がレンダリングされると、ハイドレーションエラーが発生します。このプロジェクトでは：

1. `'use client'`ディレクティブでクライアントコンポーネントを明示
2. `useEffect`内でQuillを初期化（クライアントサイドのみで実行）
3. 動的インポートでQuillモジュールをクライアントサイドでのみロード

### CSS設計

**グローバルスタイル (`globals.css`):**
- CSSリセット
- カスタムプロパティ（色、フォント）
- ユーティリティクラス

**CSS Modules:**
- コンポーネント固有のスタイル
- クラス名の自動スコープ化
- 保守性の向上

## トラブルシューティング

### よくある問題と解決方法

#### 1. 「window is not defined」エラー

**原因:** QuillがServer-Side Renderingで実行されている

**解決策:**
- `'use client'`ディレクティブが記述されているか確認
- `useEffect`内でQuillを初期化しているか確認
- 動的インポートを使用しているか確認

#### 2. エディタが表示されない

**原因:** Quillのスタイルが読み込まれていない

**解決策:**
```typescript
import 'quill/dist/quill.snow.css';
```
がEditor.tsxに含まれているか確認

#### 3. pnpmコマンドが見つからない

**原因:** pnpmがインストールされていない

**解決策:**
```bash
npm install -g pnpm
```

#### 4. TypeScriptエラー: Cannot find module 'quill'

**原因:** Quillの型定義が不足

**解決策:**
```bash
pnpm install --save-dev @types/quill
```
（注: Quill 2.0は型定義を含んでいるため、通常は不要）

#### 5. プレビューでスタイルが反映されない

**原因:** Quillのスタイルがプレビューに適用されていない

**解決策:** Preview.module.cssでQuillのクラスをターゲットにする、またはQuillのCSSをグローバルにインポート

## セキュリティに関する考慮事項

### XSS（クロスサイトスクリプティング）対策

現在の実装では`dangerouslySetInnerHTML`を使用してHTMLをレンダリングしています。

**リスク:**
- 悪意のあるスクリプトが埋め込まれる可能性

**推奨される対策:**
1. **DOMPurifyの導入:**
```bash
pnpm add dompurify @types/dompurify
```

2. **Previewコンポーネントの改善:**
```typescript
import DOMPurify from 'dompurify';

const sanitizedContent = DOMPurify.sanitize(content);
<div dangerouslySetInnerHTML={{ __html: sanitizedContent }} />
```

3. **CSP（Content Security Policy）の設定:**
Next.jsのヘッダー設定で追加のセキュリティレイヤーを追加

## パフォーマンス最適化

### 現在の最適化
- CSS Modulesによるスコープ付きスタイル
- 動的インポートによるコード分割
- pnpmによる効率的なパッケージ管理

### 今後の改善案
- `React.memo()`でPreviewコンポーネントをメモ化
- デバウンスでtext-changeイベントの頻度を削減
- 画像の遅延読み込み（Lazy Loading）
- Next.jsのImage最適化コンポーネントの活用

## ブラウザサポート

- **Chrome**: 最新版
- **Firefox**: 最新版
- **Safari**: 最新版
- **Edge**: 最新版

※ Quill 2.0の要件に準拠

## 今後の拡張案

- [ ] ローカルストレージへの自動保存
- [ ] マークダウンエクスポート機能
- [ ] ダークモード対応
- [ ] 複数ドキュメント管理
- [ ] コラボレーション編集（WebSocket）
- [ ] カスタムツールバーの追加
- [ ] ファイルドラッグ＆ドロップ
- [ ] 履歴機能（Undo/Redo拡張）

## ライセンス

このプロジェクトはMITライセンスの下で公開されています。

## 参考リンク

- [Next.js Documentation](https://nextjs.org/docs)
- [Quill Documentation](https://quilljs.com/docs)
- [Biome Documentation](https://biomejs.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [CSS Modules](https://github.com/css-modules/css-modules)

## コントリビューション

プルリクエストを歓迎します。大きな変更の場合は、まずissueを開いて変更内容を議論してください。

---

**Built with ❤️ using Next.js and Quill**
