# khongor-portfolio

Gombo Khongor's portfolio — 日本語 / English.
**Live: https://khongor-portfolio.vercel.app/**

ゴンボ・ホンゴルのポートフォリオ。日本語と英語を切り替えて読めます。

## What it shows / 内容

Master's research (session-based recommendation), a stock web app with receipt OCR that a family shop uses every day, soronzonshop.com, the Smile voice-clone internship project, the Miracle Head counseling prototype, and a skills summary.
修士研究、家族の店で毎日使われる在庫管理Webアプリ（レシートOCR付き）、soronzonshop.com、インターンの音声クローン「Smile」、Miracle Head、スキル一覧。

## Structure / 構成

```text
index.html            page content, both languages
styles.css            styles
main.js               language toggle and page behaviour
app-shell.css / .js   home-screen (PWA-style) shell: status bar, back button
manifest.webmanifest  web app manifest and icons
assets/               profile photo, icons, characters
demo/smile/           interactive voice-model demo
```

It is a static site: no build step, no dependencies.
ビルド不要の静的サイトです。

## Run locally / ローカルで動かす

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Hosted on Vercel (static, with Vercel Web Analytics).

## Notes / 補足

- Research numbers on the page are single-seed results so far, and the page says so.
- The stock app itself is private (real shop data); the page shows recorded screens with prices blurred.
