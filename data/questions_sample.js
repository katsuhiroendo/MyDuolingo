// data/questions_sample.json と同じ内容です（index.html を file:// で直接開いたときに使用）。
// JSON を編集したら README の「問題データの更新」のコマンドで再生成してください。
window.SAMPLE_QUESTIONS = [
  {
    "id": "N5_VOC_001",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "あさごはんを＿＿＿。",
    "target": "食べます",
    "reading": "たべます",
    "meaning": "eat breakfast",
    "tokens": [
      "食べます",
      "飲みます",
      "行きます",
      "見ます"
    ],
    "audioText": "朝ごはんを食べます",
    "explanation": "「ご飯」には動詞「食べます」を使います。"
  },
  {
    "id": "N5_GRM_001",
    "level": "N5",
    "category": "grammar",
    "prompt": "わたし＿＿＿{学生|がくせい}です。",
    "target": "は",
    "reading": "は",
    "meaning": "I am a student.",
    "tokens": [
      "は",
      "を",
      "に",
      "で"
    ],
    "audioText": "わたしは学生です。",
    "explanation": "「は」は文の主題（トピック）を示す助詞です。"
  },
  {
    "id": "N5_ORD_001",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：I go to school every day.",
    "target": "わたしはまいにちがっこうへいきます",
    "reading": "わたしはまいにちがっこうへいきます",
    "meaning": "I go to school every day.",
    "tokens": [
      "わたしは",
      "まいにち",
      "がっこうへ",
      "いきます",
      "たべます"
    ],
    "audioText": "わたしは毎日学校へ行きます。",
    "explanation": "主題「わたしは」→時「まいにち」→行き先「がっこうへ」→動詞の順です。"
  },
  {
    "id": "N4_GRM_001",
    "level": "N4",
    "category": "grammar",
    "prompt": "{雨|あめ}が＿＿＿、{試合|しあい}は{中止|ちゅうし}になりました。",
    "target": "降ったので",
    "reading": "ふったので",
    "meaning": "Because it rained, the game was cancelled.",
    "tokens": [
      "降ったので",
      "降るのに",
      "降っても",
      "降ったら"
    ],
    "audioText": "雨が降ったので、試合は中止になりました。",
    "explanation": "「〜ので」は客観的な原因・理由を表します。"
  },
  {
    "id": "N4_VOC_001",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{先生|せんせい}に{宿題|しゅくだい}を＿＿＿。",
    "target": "出しました",
    "reading": "だしました",
    "meaning": "I handed in my homework to the teacher.",
    "tokens": [
      "出しました",
      "入れました",
      "つけました",
      "かけました"
    ],
    "audioText": "先生に宿題を出しました。",
    "explanation": "宿題やレポートを提出することを「出す」と言います。"
  },
  {
    "id": "N4_ORD_001",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：I want to eat sushi.",
    "target": "すしがたべたいです",
    "reading": "すしがたべたいです",
    "meaning": "I want to eat sushi.",
    "tokens": [
      "すしが",
      "たべたい",
      "です",
      "のみたい"
    ],
    "audioText": "すしが食べたいです。",
    "explanation": "「〜たい」は希望を表し、対象は「が」でも示せます。"
  },
  {
    "id": "N3_GRM_001",
    "level": "N3",
    "category": "grammar",
    "prompt": "{忙|いそが}しい＿＿＿、{毎日|まいにち}{運動|うんどう}している。",
    "target": "ながらも",
    "reading": "ながらも",
    "meaning": "Although busy, (I) exercise every day.",
    "tokens": [
      "ながらも",
      "からには",
      "うちに",
      "ばかりか"
    ],
    "audioText": "忙しいながらも、毎日運動している。",
    "explanation": "「〜ながらも」：〜けれども（逆接）。前の状態と反する内容が続きます。"
  },
  {
    "id": "N3_GRM_002",
    "level": "N3",
    "category": "grammar",
    "prompt": "{日本|にほん}に{来|き}た＿＿＿のころは、{何|なに}もわからなかった。",
    "target": "ばかり",
    "reading": "ばかり",
    "meaning": "When I had just arrived in Japan, I understood nothing.",
    "tokens": [
      "ばかり",
      "ところ",
      "はず",
      "まま"
    ],
    "audioText": "日本に来たばかりのころは、何もわからなかった。",
    "explanation": "「〜たばかり」：動作が終わってから間もないことを表します。"
  },
  {
    "id": "N3_VOC_001",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{会議|かいぎ}の{時間|じかん}を{午後|ごご}に＿＿＿。",
    "target": "変更した",
    "reading": "へんこうした",
    "meaning": "(I) changed the meeting time to the afternoon.",
    "tokens": [
      "変更した",
      "交換した",
      "変化した",
      "両替した"
    ],
    "audioText": "会議の時間を午後に変更した。",
    "explanation": "予定や計画を変えるのは「変更」。「変化」は自然に変わること（自動詞的）です。"
  },
  {
    "id": "N2_GRM_001",
    "level": "N2",
    "category": "grammar",
    "prompt": "どんなに{頼|たの}まれたって、{引|ひ}き{受|う}ける＿＿＿にはいかない。",
    "target": "わけ",
    "reading": "わけ",
    "meaning": "cannot afford to / impossible to",
    "tokens": [
      "わけ",
      "もの",
      "こと",
      "はず"
    ],
    "audioText": "どんなに頼まれたって、引き受けるわけにはいかない。",
    "explanation": "「〜わけにはいかない」：社会通念や道義的理由から〜できない。"
  },
  {
    "id": "N2_GRM_002",
    "level": "N2",
    "category": "grammar",
    "prompt": "{試験|しけん}に{合格|ごうかく}できたのは、{先生|せんせい}の{指導|しどう}＿＿＿だ。",
    "target": "あってのこと",
    "reading": "あってのこと",
    "meaning": "It was only thanks to the teacher's guidance.",
    "tokens": [
      "あってのこと",
      "ばかりのこと",
      "ことだから",
      "どころではない"
    ],
    "audioText": "試験に合格できたのは、先生の指導あってのことだ。",
    "explanation": "「AあってのB」：Aがあるからこそ Bが成り立つ。"
  },
  {
    "id": "N2_VOC_001",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{予算|よさん}の{都合|つごう}で、{計画|けいかく}を{大幅|おおはば}に＿＿＿せざるを{得|え}なかった。",
    "target": "縮小",
    "reading": "しゅくしょう",
    "meaning": "Due to budget, we had to scale down the plan significantly.",
    "tokens": [
      "縮小",
      "減少",
      "低下",
      "短縮"
    ],
    "audioText": "予算の都合で、計画を大幅に縮小せざるを得なかった。",
    "explanation": "規模を小さくするのは「縮小」。「減少・低下」は「〜が減る」という自動詞的な語です。"
  }
];
