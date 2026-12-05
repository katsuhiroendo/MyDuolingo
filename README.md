# にほんごステップ — JLPT N5〜N2 日本語学習Webアプリ

Duolingo型のゲーミフィケーション（ストリーク・セッション内ループ復習・タップ式トークンUI）と、
Leitner式5段階間隔反復（SRS）を組み合わせた、完全クライアントサイドの日本語学習ツールです。
ビルド不要の Vanilla JavaScript / HTML / CSS で動作し、データはブラウザの LocalStorage に保存されます。

マスコットは柴犬の **しばお (Shibo)** です。

## 公開と起動（JLS からのみ）

JLS（Japanese Learning Studio）の他のツールと同じく、**JLS にログインしてから起動したときだけ使えます**。

- 公開先: <https://nihongo-step-5j8.pages.dev/>（Cloudflare Pages の無料枠）
- JLS の生徒ホームのカード／教師のツール一覧から開くと、JLS の API（`GET /api/v1/auth/sso/nihongo-step`）が
  24時間有効のチケット（HMAC-SHA256、`aud: "nihongo-step"`）を付けた URL `?ticket=…&lang=…` を開きます。
- `js/jls-gate.js` がブラウザでチケットを確かめ、URL から消してタブ（sessionStorage）に保存します。
  チケットがない・期限切れ・別ツール用・改ざんされたときは「利用制限」画面と「JLSを開く」ボタンだけを表示します。
  鍵はブラウザに配られるので本当の秘密ではありません（他の JLS ゲームと同じ方式）。
- 学習データは JLS の利用者ごとに分けて保存します（`jp_learning_progress:<uid>`）。

### ローカルで試す

```bash
python3 -m http.server 8123 --bind 127.0.0.1
```

チケットが必要です。JLS のローカル環境（8787）から起動するか、同じ鍵で署名した試験用チケットを付けて開きます。

### デプロイ（Cloudflare Pages・無料枠）

公開するファイルだけを一時フォルダーにコピーしてから上げます。

```bash
rm -rf /tmp/nihongo-step-dist && mkdir /tmp/nihongo-step-dist && cp -R index.html css js data assets BGM /tmp/nihongo-step-dist/
npx wrangler pages deploy /tmp/nihongo-step-dist --project-name nihongo-step --branch main
```

## 多言語対応

JLS と同じ7言語（日本語・English・Tiếng Việt・Bahasa Melayu・Bahasa Indonesia・Español・ภาษาไทย）。
ホームと利用制限画面の国旗ボタンで切りかえます。言語は `?lang=` → 前回選んだ言語 → JLS のチケットの言語 → ブラウザの言語 → 英語 の順に決まります。

- 画面の文言: `js/i18n.js`（キーごとに7言語）
- 問題の意味・解説の訳: `data/questions_i18n.js`（`window.QUESTION_I18N`。Claude による訳で、教師の確認前）
- 日本語の問題文・選択肢は翻訳しません。解説は日本語の原文の下に訳を表示します（日本語の画面では原文のみ）。
- 並べかえ問題は、作る文の意味を学習者の言語で表示します。

## 構成

```
├── index.html                # 単一画面SPA（max-width 500px のモバイルコンテナ）
├── css/style.css             # フラットデザイン・トークン/シート/プログレスのアニメーション
├── js/
│   ├── app.js                # 全体オーケストレーション・イベント
│   ├── srs.js                # Leitner 5-box SRS・セッションキュー・ループ復習
│   ├── storage.js            # LocalStorage・ストリーク判定・JSONインポート/エクスポート
│   ├── speech.js             # Web Speech API（読み上げ・音声認識）
│   ├── bgm.js                # 画面ごとのBGM（クロスフェード・ミュート）
│   ├── i18n.js               # 7言語の画面文言・言語の切りかえ
│   ├── jls-gate.js           # JLS のチケットの確認（JLS からのみ起動）
│   └── ui.js                 # DOM描画（トークン、プログレスバー、ルビ、しばお）
├── data/
│   ├── questions_sample.json # N5〜N2 問題（各レベル60問・計240問）
│   ├── questions_sample.js   # 上記と同内容（file:// 用）
│   └── questions_i18n.js     # 意味・解説の訳（en / vi / ms / id / es / th）
├── assets/shibo/             # しばおの6ポーズ
└── BGM/                      # BGM（MP3）
```

## 学習の仕組み

- **SRS**: Box1→1日 / Box2→3日 / Box3→7日 / Box4→14日 / Box5→30日。正解で1つ昇格、誤答で Box1（翌日）へ。
- **セッション**: 復習期日が来た問題（最大10）＋未学習（最大5）＝最大15問。誤答はセッション末尾で再出題し、全問正解で完了。SRS の更新は各問題の最初の回答時のみです。
- **レベル選択**: ホーム画面の「新しく学ぶレベル」で、新しい問題を出すレベル（すべて／N5〜N2）を選べます。
  復習の期日が来た問題は、選んだレベルに関係なく出題されます。選択はブラウザに保存されます。
- **出題形式**: N5/N4 はトークンをタップして回答エリアへ並べる形式、N3/N2 は4択。
  並べかえ問題で別の語順も正しい場合は、問題データの `alternatives` に正解として追加できます。
- **セーブして終了**: レッスン中の「💾 セーブして終了」で、今の位置を保存してホームへ戻ります。
  ホームの「続きから再開」で同じ問題から続けられます（セーブはその日のうちだけ有効）。✕ はセーブせずに終了します。
- **ストリーク**: セッション完了で更新。1日空いてもフリーズがあれば1つ消費して継続。7日達成ごとにフリーズ+1（最大2）。
- **ルビ**: 問題文中の `{漢字|かんじ}` は `<ruby>` で表示されます。
- **音声**: 🔊 で ja-JP 読み上げ（N5/N4 は 0.85 倍速）。🎤 で発話して回答（対応ブラウザのみ）。
- **BGM**: ホーム「Shiba Study Stroll」、レッスン中「Puzzle Pond」、完了時「Quest Complete Fanfare」（1回のみ）。
  ブラウザの自動再生制限のため、最初のタップ後に流れ始めます。🎵 ボタンでミュート（設定は保存）。
  読み上げ中は音量を下げ、🎤 の聞き取り中は無音にします。
- **キーボード**: Enter でチェック／次へ、数字キーで4択を選択。

### しばおの出番

| ポーズ | 表示タイミング |
| --- | --- |
| こんにちは！ | ホーム画面（ストリークなし／今日達成済み） |
| うーん… | 問題の出題中（問題文の横） |
| せいかい！ | 正解時のボトムシート |
| どんまい！ | 誤答時のボトムシート（連続ミスで励ましメッセージ） |
| その調子！ | ストリーク更新画面、継続中のホーム画面、3問連続正解 |
| おめでとう！ | セッション完了画面 |

## 問題データの更新

`data/questions_sample.json` を編集したら、file:// 用のコピーを再生成します。

```bash
node -e "const fs=require('fs');const d=JSON.parse(fs.readFileSync('data/questions_sample.json','utf8'));fs.writeFileSync('data/questions_sample.js','// data/questions_sample.json と同じ内容です（index.html を file:// で直接開いたときに使用）。\n// JSON を編集したら README の「問題データの更新」のコマンドで再生成してください。\nwindow.SAMPLE_QUESTIONS = '+JSON.stringify(d,null,2)+';\n')"
```

## バックアップ

ホーム画面の「データの保存・読み込み」から、進捗を `progress_backup.json` としてエクスポート／インポートできます。
不正なファイルは読み込まれず、現在のデータはそのまま残ります。
