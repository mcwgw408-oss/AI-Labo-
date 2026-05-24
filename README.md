# AI構想Labo

AI関連のnote案、作りたいミニアプリ案、AI実験ログを保存・整理するReactアプリです。

## ローカルで確認する

```bash
npm install
npm run dev
```

## GitHub Pagesで公開する手順

公開URLは次の形になります。

```text
https://mcwgw408-oss.github.io/AI-Labo-/
```

### 1. GitHubでリポジトリを作る

GitHubで新しいリポジトリを作成します。

- Repository name: `AI-Labo-`
- Public / Private: `Public`
- README、.gitignore、license は追加しない

### 2. このフォルダからGitHubへ送る

リポジトリを作ったあと、このフォルダで次を実行します。

```bash
git push -u origin master
```

### 3. Pagesの公開を確認する

pushするとGitHub Actionsが自動でビルドと公開を行います。

GitHubのリポジトリ画面で `Actions` タブを開き、`Deploy to GitHub Pages` が成功すれば公開完了です。

反映まで1分ほどかかることがあります。

## スマホ対応

スマホ幅では、タブ・フォーム・カードが縦に並ぶようにしています。
横スクロールが出ないように余白と入力欄の幅も調整済みです。
