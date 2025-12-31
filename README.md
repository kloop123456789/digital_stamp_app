# Digital Stamp App (デジタルスタンプアプリ)

画像に「YYYYMMDD:HHMM」形式のデジタル時計風日時スタンプを刻印するWebアプリケーションです。
撮影日や現在時刻を、レトロでクールなデジタルフォント（Orbitron）で写真の右下に追加します。

## 特徴
- **簡単な操作**: 画像を選択するだけで自動的にプレビューが表示されます。
- **デジタルフォント**: 7セグメントLEDのようなデジタル調のフォント（Orange色）を採用。
- **日時調整可能**: デフォルトで現在時刻が設定されますが、任意の日時に変更可能です。
- **自動調整**: 画像のサイズに合わせて、フォントサイズや配置場所を自動的に調整します。
- **プライバシー重視**: 画像処理はすべてブラウザ上（ローカル）で行われるため、サーバーに画像がアップロードされることはありません。

## 使い方
1. `index.html` をブラウザで開きます。
2. 「Choose Image」ボタンをクリックして、画像をアップロードします。
3. 右下の「Date & Time」設定で、スタンプしたい日時を指定します（デフォルトは現在時刻）。
4. プレビューで仕上がりを確認します。
5. 「Download Image」ボタンをクリックして、保存します。

## 技術スタック
- HTML5
- CSS3 (Google Fonts: Orbitron)
- JavaScript (Canvas API)

## GitHubへのアップロードと公開方法

### 1. リポジトリの作成
1. GitHubにログインし、右上の「+」アイコンから「New repository」を選択します。
2. **Repository name** に `digital-stamp-app` など好きな名前を入力します。
3. **Public**（公開）を選択し、「Create repository」をクリックします。

### 2. ファイルのアップロード（Webブラウザ経由）
1. 作成したリポジトリの画面で、「uploading an existing file」というリンクをクリックします。
2. このフォルダ（`digital_stamp_app`）の中にある全ファイル（`index.html`, `style.css`, `script.js`, `README.md`）をドラッグ＆ドロップします。
3. アップロード完了後、下の「Commit changes」ボタンをクリックして保存します。

### 3. GitHub Pagesでの公開（推奨）
Webアプリとして誰でも使えるように公開することができます。
1. リポジトリの **Settings** タブを開きます。
2. 左側のメニューから **Pages** を選択します。
3. **Build and deployment** の **Branch** で `main` (または `master`) を選択し、「Save」をクリックします。
### 4. コマンドライン（CLI）でのアップロード方法
コマンドラインを使いたい場合は、以下の手順を実行してください。

1. ターミナル（PowerShellなど）を開き、プロジェクトフォルダに移動します。
   ```powershell
   cd d:\antigravity_code\digital_stamp_app
   ```

2. Gitを初期化してファイルをコミットします。
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

3. GitHubで空のリポジトリを作成した後、以下のコマンドでアップロード（プッシュ）します。
   ※ `your-username` は自分のユーザー名に置き換えてください。
   ```bash
   git branch -M main
   git remote add origin https://github.com/your-username/digital-stamp-app.git
   git push -u origin main
   ```


