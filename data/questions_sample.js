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
    "explanation": "主題「わたしは」→時「まいにち」→行き先「がっこうへ」→動詞の順です。",
    "alternatives": [
      "まいにちわたしはがっこうへいきます"
    ]
  },
  {
    "id": "N5_VOC_002",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{毎朝|まいあさ}、コーヒーを＿＿＿。",
    "target": "飲みます",
    "reading": "のみます",
    "meaning": "I drink coffee every morning.",
    "tokens": [
      "飲みます",
      "食べます",
      "書きます",
      "読みます"
    ],
    "audioText": "毎朝、コーヒーを飲みます。",
    "explanation": "飲み物には「飲みます」を使います。"
  },
  {
    "id": "N5_VOC_003",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{図書館|としょかん}で{本|ほん}を＿＿＿。",
    "target": "借ります",
    "reading": "かります",
    "meaning": "I borrow books at the library.",
    "tokens": [
      "借ります",
      "飲みます",
      "乗ります",
      "泳ぎます"
    ],
    "audioText": "図書館で本を借ります。",
    "explanation": "図書館で本を「借ります」。返すときは「返します」です。"
  },
  {
    "id": "N5_VOC_004",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{寒|さむ}いですから、まどを＿＿＿ください。",
    "target": "しめて",
    "reading": "しめて",
    "meaning": "It's cold, so please close the window.",
    "tokens": [
      "しめて",
      "あけて",
      "かいて",
      "よんで"
    ],
    "audioText": "寒いですから、まどをしめてください。",
    "explanation": "寒いときは窓を「しめます」。反対は「あけます」です。"
  },
  {
    "id": "N5_VOC_005",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "この{部屋|へや}は{暗|くら}いです。{電気|でんき}を＿＿＿ください。",
    "target": "つけて",
    "reading": "つけて",
    "meaning": "This room is dark. Please turn on the light.",
    "tokens": [
      "つけて",
      "けして",
      "きって",
      "とって"
    ],
    "audioText": "この部屋は暗いです。電気をつけてください。",
    "explanation": "電気を明るくするのは「つけます」。暗くするのは「けします」です。"
  },
  {
    "id": "N5_VOC_006",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{夏|なつ}は{暑|あつ}いです。{冬|ふゆ}は＿＿＿です。",
    "target": "さむい",
    "reading": "さむい",
    "meaning": "Summer is hot. Winter is cold.",
    "tokens": [
      "さむい",
      "あつい",
      "たかい",
      "ひろい"
    ],
    "audioText": "夏は暑いです。冬はさむいです。",
    "explanation": "「あつい」の反対は「さむい」です。"
  },
  {
    "id": "N5_VOC_007",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{父|ちち}の{父|ちち}は、{私|わたし}の＿＿＿です。",
    "target": "そふ",
    "reading": "そふ",
    "meaning": "My father's father is my grandfather.",
    "tokens": [
      "そふ",
      "そぼ",
      "あに",
      "おじ"
    ],
    "audioText": "父の父は、私のそふです。",
    "explanation": "父や母のお父さんは「そふ（祖父）」、お母さんは「そぼ（祖母）」です。"
  },
  {
    "id": "N5_VOC_008",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{一週間|いっしゅうかん}は＿＿＿です。",
    "target": "なのか",
    "reading": "なのか",
    "meaning": "A week is seven days.",
    "tokens": [
      "なのか",
      "むいか",
      "ようか",
      "いつか"
    ],
    "audioText": "一週間はなのかです。",
    "explanation": "7日は「なのか」。6日は「むいか」、8日は「ようか」、5日は「いつか」です。"
  },
  {
    "id": "N5_VOC_009",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{今日|きょう}は{月曜日|げつようび}です。{明日|あした}は＿＿＿です。",
    "target": "火曜日",
    "reading": "かようび",
    "meaning": "Today is Monday. Tomorrow is Tuesday.",
    "tokens": [
      "火曜日",
      "水曜日",
      "日曜日",
      "木曜日"
    ],
    "audioText": "今日は月曜日です。明日は火曜日です。",
    "explanation": "月曜日の次は「火曜日（かようび）」です。"
  },
  {
    "id": "N5_VOC_010",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{本|ほん}を{三|さん}＿＿＿{買|か}いました。",
    "target": "冊",
    "reading": "さつ",
    "meaning": "I bought three books.",
    "tokens": [
      "冊",
      "枚",
      "本",
      "匹"
    ],
    "audioText": "本を三冊買いました。",
    "explanation": "本やノートは「冊（さつ）」で数えます。"
  },
  {
    "id": "N5_VOC_011",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{紙|かみ}を{二|に}＿＿＿ください。",
    "target": "枚",
    "reading": "まい",
    "meaning": "Please give me two sheets of paper.",
    "tokens": [
      "枚",
      "冊",
      "台",
      "人"
    ],
    "audioText": "紙を二枚ください。",
    "explanation": "紙やシャツなど、うすい物は「枚（まい）」で数えます。"
  },
  {
    "id": "N5_VOC_012",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{兄|あに}は{背|せ}が＿＿＿です。",
    "target": "たかい",
    "reading": "たかい",
    "meaning": "My older brother is tall.",
    "tokens": [
      "たかい",
      "ひろい",
      "おもい",
      "はやい"
    ],
    "audioText": "兄は背がたかいです。",
    "explanation": "身長が大きいことは「背が高い」と言います。"
  },
  {
    "id": "N5_VOC_013",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{日曜日|にちようび}は{学校|がっこう}が＿＿＿です。",
    "target": "やすみ",
    "reading": "やすみ",
    "meaning": "School is closed on Sundays.",
    "tokens": [
      "やすみ",
      "しごと",
      "びょうき",
      "てんき"
    ],
    "audioText": "日曜日は学校がやすみです。",
    "explanation": "学校がない日は「休み（やすみ）」です。"
  },
  {
    "id": "N5_VOC_014",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{手|て}を＿＿＿から、ごはんを{食|た}べます。",
    "target": "あらって",
    "reading": "あらって",
    "meaning": "I wash my hands before eating.",
    "tokens": [
      "あらって",
      "あびて",
      "はいて",
      "きて"
    ],
    "audioText": "手をあらってから、ごはんを食べます。",
    "explanation": "手や顔は「あらいます」。シャワーは「あびます」です。"
  },
  {
    "id": "N5_VOC_015",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{雨|あめ}が{降|ふ}っています。＿＿＿をさしてください。",
    "target": "かさ",
    "reading": "かさ",
    "meaning": "It's raining. Please use an umbrella.",
    "tokens": [
      "かさ",
      "くつ",
      "ぼうし",
      "かばん"
    ],
    "audioText": "雨が降っています。かさをさしてください。",
    "explanation": "「かさをさす」で傘を広げて使うという意味です。"
  },
  {
    "id": "N5_VOC_016",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{目|め}が{悪|わる}いので、＿＿＿をかけます。",
    "target": "めがね",
    "reading": "めがね",
    "meaning": "My eyesight is bad, so I wear glasses.",
    "tokens": [
      "めがね",
      "ぼうし",
      "くつ",
      "とけい"
    ],
    "audioText": "目が悪いので、めがねをかけます。",
    "explanation": "めがねは「かけます」。ぼうしは「かぶります」です。"
  },
  {
    "id": "N5_VOC_017",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{電話|でんわ}＿＿＿は{何番|なんばん}ですか。",
    "target": "ばんごう",
    "reading": "ばんごう",
    "meaning": "What is your phone number?",
    "tokens": [
      "ばんごう",
      "じかん",
      "ところ",
      "なまえ"
    ],
    "audioText": "電話ばんごうは何番ですか。",
    "explanation": "「電話番号（でんわばんごう）」で phone number です。"
  },
  {
    "id": "N5_VOC_018",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "あたらしいシャツを＿＿＿。",
    "target": "きます",
    "reading": "きます",
    "meaning": "I put on a new shirt.",
    "tokens": [
      "きます",
      "はきます",
      "かぶります",
      "かけます"
    ],
    "audioText": "あたらしいシャツをきます。",
    "explanation": "シャツやセーターなど上半身の服は「着ます（きます）」。"
  },
  {
    "id": "N5_VOC_019",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{外|そと}に{出|で}るまえに、くつを＿＿＿。",
    "target": "はきます",
    "reading": "はきます",
    "meaning": "I put on my shoes before going out.",
    "tokens": [
      "はきます",
      "きます",
      "かぶります",
      "かけます"
    ],
    "audioText": "外に出るまえに、くつをはきます。",
    "explanation": "くつやズボンなど下半身のものは「はきます」。"
  },
  {
    "id": "N5_VOC_020",
    "level": "N5",
    "category": "vocabulary",
    "prompt": "{日|ひ}が{強|つよ}いので、ぼうしを＿＿＿。",
    "target": "かぶります",
    "reading": "かぶります",
    "meaning": "The sun is strong, so I wear a hat.",
    "tokens": [
      "かぶります",
      "はきます",
      "きます",
      "のみます"
    ],
    "audioText": "日が強いので、ぼうしをかぶります。",
    "explanation": "ぼうしは頭に「かぶります」。"
  },
  {
    "id": "N5_GRM_002",
    "level": "N5",
    "category": "grammar",
    "prompt": "{毎日|まいにち}{電車|でんしゃ}＿＿＿{会社|かいしゃ}へ{行|い}きます。",
    "target": "で",
    "reading": "で",
    "meaning": "I go to work by train every day.",
    "tokens": [
      "で",
      "に",
      "を",
      "が"
    ],
    "audioText": "毎日電車で会社へ行きます。",
    "explanation": "手段・方法は「で」で表します（電車で、バスで）。"
  },
  {
    "id": "N5_GRM_003",
    "level": "N5",
    "category": "grammar",
    "prompt": "{日本|にほん}＿＿＿{行|い}きたいです。",
    "target": "へ",
    "reading": "へ",
    "meaning": "I want to go to Japan.",
    "tokens": [
      "へ",
      "を",
      "で",
      "が"
    ],
    "audioText": "日本へ行きたいです。",
    "explanation": "行き先は「へ」（または「に」）で表します。"
  },
  {
    "id": "N5_GRM_004",
    "level": "N5",
    "category": "grammar",
    "prompt": "{机|つくえ}の{上|うえ}＿＿＿{本|ほん}があります。",
    "target": "に",
    "reading": "に",
    "meaning": "There is a book on the desk.",
    "tokens": [
      "に",
      "で",
      "を",
      "へ"
    ],
    "audioText": "机の上に本があります。",
    "explanation": "物がある場所は「〜に あります」です。"
  },
  {
    "id": "N5_GRM_005",
    "level": "N5",
    "category": "grammar",
    "prompt": "{公園|こうえん}＿＿＿{子|こ}どもが{遊|あそ}んでいます。",
    "target": "で",
    "reading": "で",
    "meaning": "Children are playing in the park.",
    "tokens": [
      "で",
      "に",
      "を",
      "へ"
    ],
    "audioText": "公園で子どもが遊んでいます。",
    "explanation": "動作をする場所は「で」です。存在の場所「に」と区別しましょう。"
  },
  {
    "id": "N5_GRM_006",
    "level": "N5",
    "category": "grammar",
    "prompt": "{友|とも}だち＿＿＿{映画|えいが}を{見|み}ました。",
    "target": "と",
    "reading": "と",
    "meaning": "I watched a movie with a friend.",
    "tokens": [
      "と",
      "を",
      "へ",
      "に"
    ],
    "audioText": "友だちと映画を見ました。",
    "explanation": "いっしょに何かをする相手は「と」です。"
  },
  {
    "id": "N5_GRM_007",
    "level": "N5",
    "category": "grammar",
    "prompt": "これは{私|わたし}＿＿＿かばんです。",
    "target": "の",
    "reading": "の",
    "meaning": "This is my bag.",
    "tokens": [
      "の",
      "が",
      "を",
      "に"
    ],
    "audioText": "これは私のかばんです。",
    "explanation": "持ち主は「名詞＋の＋名詞」で表します。"
  },
  {
    "id": "N5_GRM_008",
    "level": "N5",
    "category": "grammar",
    "prompt": "りんご＿＿＿みかんを{買|か}いました。",
    "target": "と",
    "reading": "と",
    "meaning": "I bought apples and oranges.",
    "tokens": [
      "と",
      "で",
      "に",
      "へ"
    ],
    "audioText": "りんごとみかんを買いました。",
    "explanation": "名詞を全部並べるときは「AとB」です。"
  },
  {
    "id": "N5_GRM_009",
    "level": "N5",
    "category": "grammar",
    "prompt": "{私|わたし}は{肉|にく}＿＿＿{好|す}きです。",
    "target": "が",
    "reading": "が",
    "meaning": "I like meat.",
    "tokens": [
      "が",
      "を",
      "に",
      "で"
    ],
    "audioText": "私は肉が好きです。",
    "explanation": "「好き・きらい・上手」の対象は「が」で表します。"
  },
  {
    "id": "N5_GRM_010",
    "level": "N5",
    "category": "grammar",
    "prompt": "{日本語|にほんご}＿＿＿{少|すこ}しわかります。",
    "target": "が",
    "reading": "が",
    "meaning": "I understand a little Japanese.",
    "tokens": [
      "が",
      "を",
      "に",
      "で"
    ],
    "audioText": "日本語が少しわかります。",
    "explanation": "「わかります」の対象は「が」です。"
  },
  {
    "id": "N5_GRM_011",
    "level": "N5",
    "category": "grammar",
    "prompt": "{昨日|きのう}は{寒|さむ}＿＿＿。",
    "target": "かったです",
    "reading": "かったです",
    "meaning": "It was cold yesterday.",
    "tokens": [
      "かったです",
      "いでした",
      "いです",
      "かったでした"
    ],
    "audioText": "昨日は寒かったです。",
    "explanation": "い形容詞の過去は「〜かったです」。「〜いでした」は間違いです。"
  },
  {
    "id": "N5_GRM_012",
    "level": "N5",
    "category": "grammar",
    "prompt": "{昨日|きのう}は{雨|あめ}＿＿＿。",
    "target": "でした",
    "reading": "でした",
    "meaning": "It was rainy yesterday.",
    "tokens": [
      "でした",
      "かったです",
      "くないです",
      "いでした"
    ],
    "audioText": "昨日は雨でした。",
    "explanation": "名詞の過去は「〜でした」です。"
  },
  {
    "id": "N5_GRM_013",
    "level": "N5",
    "category": "grammar",
    "prompt": "{部屋|へや}を{掃除|そうじ}＿＿＿から、{出|で}かけます。",
    "target": "して",
    "reading": "して",
    "meaning": "I'll go out after cleaning the room.",
    "tokens": [
      "して",
      "した",
      "する",
      "しよう"
    ],
    "audioText": "部屋を掃除してから、出かけます。",
    "explanation": "「〜てから」で、ある動作の後に次の動作をすることを表します。"
  },
  {
    "id": "N5_GRM_014",
    "level": "N5",
    "category": "grammar",
    "prompt": "{窓|まど}を{開|あ}け＿＿＿もいいですか。",
    "target": "て",
    "reading": "て",
    "meaning": "May I open the window?",
    "tokens": [
      "て",
      "た",
      "る",
      "ない"
    ],
    "audioText": "窓を開けてもいいですか。",
    "explanation": "許可を求めるときは「〜てもいいですか」です。"
  },
  {
    "id": "N5_GRM_015",
    "level": "N5",
    "category": "grammar",
    "prompt": "ここでたばこを{吸|す}っては＿＿＿。",
    "target": "いけません",
    "reading": "いけません",
    "meaning": "You must not smoke here.",
    "tokens": [
      "いけません",
      "いいです",
      "あります",
      "います"
    ],
    "audioText": "ここでたばこを吸ってはいけません。",
    "explanation": "禁止は「〜てはいけません」です。"
  },
  {
    "id": "N5_GRM_016",
    "level": "N5",
    "category": "grammar",
    "prompt": "{一緒|いっしょ}に{昼|ひる}ごはんを{食|た}べ＿＿＿か。",
    "target": "ません",
    "reading": "ません",
    "meaning": "Won't you have lunch with me?",
    "tokens": [
      "ません",
      "ました",
      "ない",
      "よう"
    ],
    "audioText": "一緒に昼ごはんを食べませんか。",
    "explanation": "さそうときは「〜ませんか」を使います。"
  },
  {
    "id": "N5_GRM_017",
    "level": "N5",
    "category": "grammar",
    "prompt": "{疲|つか}れましたね。ちょっと{休|やす}み＿＿＿。",
    "target": "ましょう",
    "reading": "ましょう",
    "meaning": "We're tired. Let's take a short break.",
    "tokens": [
      "ましょう",
      "ません",
      "ました",
      "たい"
    ],
    "audioText": "疲れましたね。ちょっと休みましょう。",
    "explanation": "「〜ましょう」で、いっしょにしようと提案します。"
  },
  {
    "id": "N5_GRM_018",
    "level": "N5",
    "category": "grammar",
    "prompt": "{新|あたら}しいくつが＿＿＿です。",
    "target": "ほしい",
    "reading": "ほしい",
    "meaning": "I want new shoes.",
    "tokens": [
      "ほしい",
      "たい",
      "します",
      "ほしがる"
    ],
    "audioText": "新しいくつがほしいです。",
    "explanation": "物がほしいときは「名詞＋が ほしいです」。"
  },
  {
    "id": "N5_GRM_019",
    "level": "N5",
    "category": "grammar",
    "prompt": "すしが{食|た}べ＿＿＿です。",
    "target": "たい",
    "reading": "たい",
    "meaning": "I want to eat sushi.",
    "tokens": [
      "たい",
      "ほしい",
      "よう",
      "ましょう"
    ],
    "audioText": "すしが食べたいです。",
    "explanation": "したいことは「動詞ます形＋たいです」。"
  },
  {
    "id": "N5_GRM_020",
    "level": "N5",
    "category": "grammar",
    "prompt": "{東京|とうきょう}は{大阪|おおさか}＿＿＿{大|おお}きいです。",
    "target": "より",
    "reading": "より",
    "meaning": "Tokyo is bigger than Osaka.",
    "tokens": [
      "より",
      "ほど",
      "まで",
      "から"
    ],
    "audioText": "東京は大阪より大きいです。",
    "explanation": "比べるときは「AはBより〜」です。"
  },
  {
    "id": "N5_GRM_021",
    "level": "N5",
    "category": "grammar",
    "prompt": "テストは{九時|くじ}＿＿＿{十時|じゅうじ}までです。",
    "target": "から",
    "reading": "から",
    "meaning": "The test is from 9 to 10.",
    "tokens": [
      "から",
      "まで",
      "に",
      "で"
    ],
    "audioText": "テストは九時から十時までです。",
    "explanation": "始まりは「から」、終わりは「まで」です。"
  },
  {
    "id": "N5_GRM_022",
    "level": "N5",
    "category": "grammar",
    "prompt": "{毎晩|まいばん}{十一時|じゅういちじ}＿＿＿{寝|ね}ます。",
    "target": "に",
    "reading": "に",
    "meaning": "I go to bed at 11 every night.",
    "tokens": [
      "に",
      "で",
      "を",
      "が"
    ],
    "audioText": "毎晩十一時に寝ます。",
    "explanation": "時刻には「に」をつけます（7時に、11時に）。"
  },
  {
    "id": "N5_GRM_023",
    "level": "N5",
    "category": "grammar",
    "prompt": "{教室|きょうしつ}に{学生|がくせい}が{何人|なんにん}＿＿＿か。",
    "target": "います",
    "reading": "います",
    "meaning": "How many students are in the classroom?",
    "tokens": [
      "います",
      "あります",
      "します",
      "なります"
    ],
    "audioText": "教室に学生が何人いますか。",
    "explanation": "人や動物は「います」、物は「あります」です。"
  },
  {
    "id": "N5_GRM_024",
    "level": "N5",
    "category": "grammar",
    "prompt": "{机|つくえ}の{下|した}にねこが＿＿＿。",
    "target": "います",
    "reading": "います",
    "meaning": "There is a cat under the desk.",
    "tokens": [
      "います",
      "あります",
      "です",
      "いきます"
    ],
    "audioText": "机の下にねこがいます。",
    "explanation": "生き物がいるときは「います」を使います。"
  },
  {
    "id": "N5_GRM_025",
    "level": "N5",
    "category": "grammar",
    "prompt": "この{部屋|へや}は{静|しず}か＿＿＿{広|ひろ}いです。",
    "target": "で",
    "reading": "で",
    "meaning": "This room is quiet and spacious.",
    "tokens": [
      "で",
      "くて",
      "と",
      "に"
    ],
    "audioText": "この部屋は静かで広いです。",
    "explanation": "な形容詞をつなぐときは「〜で」です（静かで、きれいで）。"
  },
  {
    "id": "N5_GRM_026",
    "level": "N5",
    "category": "grammar",
    "prompt": "この{部屋|へや}は{明|あか}る＿＿＿{広|ひろ}いです。",
    "target": "くて",
    "reading": "くて",
    "meaning": "This room is bright and spacious.",
    "tokens": [
      "くて",
      "で",
      "いで",
      "くで"
    ],
    "audioText": "この部屋は明るくて広いです。",
    "explanation": "い形容詞をつなぐときは「〜くて」です（明るくて、安くて）。"
  },
  {
    "id": "N5_GRM_027",
    "level": "N5",
    "category": "grammar",
    "prompt": "{毎朝|まいあさ}シャワーを{浴|あ}び＿＿＿、{朝|あさ}ごはんを{食|た}べます。",
    "target": "て",
    "reading": "て",
    "meaning": "Every morning I take a shower and eat breakfast.",
    "tokens": [
      "て",
      "た",
      "る",
      "に"
    ],
    "audioText": "毎朝シャワーを浴びて、朝ごはんを食べます。",
    "explanation": "動作を順番に並べるときは「て形」でつなぎます。"
  },
  {
    "id": "N5_GRM_028",
    "level": "N5",
    "category": "grammar",
    "prompt": "あの{人|ひと}は＿＿＿ですか。",
    "target": "だれ",
    "reading": "だれ",
    "meaning": "Who is that person?",
    "tokens": [
      "だれ",
      "なに",
      "どこ",
      "いつ"
    ],
    "audioText": "あの人はだれですか。",
    "explanation": "人をたずねるときは「だれ」です。"
  },
  {
    "id": "N5_GRM_029",
    "level": "N5",
    "category": "grammar",
    "prompt": "{駅|えき}まで{歩|ある}いて{十分|じゅっぷん}＿＿＿かかります。",
    "target": "ぐらい",
    "reading": "ぐらい",
    "meaning": "It takes about ten minutes to walk to the station.",
    "tokens": [
      "ぐらい",
      "ごろ",
      "まで",
      "から"
    ],
    "audioText": "駅まで歩いて十分ぐらいかかります。",
    "explanation": "時間の長さのおよそは「ぐらい」、時刻のおよそは「ごろ」です。"
  },
  {
    "id": "N5_ORD_002",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：This is my umbrella.",
    "target": "これはわたしのかさです",
    "reading": "これはわたしのかさです",
    "meaning": "This is my umbrella.",
    "tokens": [
      "これは",
      "わたしの",
      "かさ",
      "です",
      "それを"
    ],
    "audioText": "これは私の傘です。",
    "explanation": "「これは＋持ち主の＋物＋です」の順です。"
  },
  {
    "id": "N5_ORD_003",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：Where is the station?",
    "target": "えきはどこですか",
    "reading": "えきはどこですか",
    "meaning": "Where is the station?",
    "tokens": [
      "えきは",
      "どこ",
      "ですか",
      "だれ"
    ],
    "audioText": "駅はどこですか。",
    "explanation": "場所をたずねるときは「〜はどこですか」。"
  },
  {
    "id": "N5_ORD_004",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：I want to drink cold water.",
    "target": "つめたいみずがのみたいです",
    "reading": "つめたいみずがのみたいです",
    "meaning": "I want to drink cold water.",
    "tokens": [
      "つめたい",
      "みずが",
      "のみたいです",
      "あつい"
    ],
    "audioText": "冷たい水が飲みたいです。",
    "explanation": "形容詞は名詞の前に置きます。「〜が のみたいです」。"
  },
  {
    "id": "N5_ORD_005",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：There is a cat under the table.",
    "target": "テーブルのしたにねこがいます",
    "reading": "テーブルのしたにねこがいます",
    "meaning": "There is a cat under the table.",
    "tokens": [
      "テーブルの",
      "したに",
      "ねこが",
      "います",
      "あります"
    ],
    "audioText": "テーブルの下に猫がいます。",
    "explanation": "「場所に＋ものが＋います／あります」。",
    "alternatives": [
      "ねこがテーブルのしたにいます"
    ]
  },
  {
    "id": "N5_ORD_006",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：My older sister is a teacher.",
    "target": "あねはせんせいです",
    "reading": "あねはせんせいです",
    "meaning": "My older sister is a teacher.",
    "tokens": [
      "あねは",
      "せんせい",
      "です",
      "がくせい"
    ],
    "audioText": "姉は先生です。",
    "explanation": "「AはBです」の基本文です。"
  },
  {
    "id": "N5_ORD_007",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：Please speak slowly.",
    "target": "ゆっくりはなしてください",
    "reading": "ゆっくりはなしてください",
    "meaning": "Please speak slowly.",
    "tokens": [
      "ゆっくり",
      "はなして",
      "ください",
      "はやく"
    ],
    "audioText": "ゆっくり話してください。",
    "explanation": "お願いは「〜てください」。副詞は動詞の前に置きます。"
  },
  {
    "id": "N5_ORD_008",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：I went to Kyoto by train.",
    "target": "でんしゃできょうとへいきました",
    "reading": "でんしゃできょうとへいきました",
    "meaning": "I went to Kyoto by train.",
    "tokens": [
      "でんしゃで",
      "きょうとへ",
      "いきました",
      "バスを"
    ],
    "audioText": "電車で京都へ行きました。",
    "explanation": "手段「で」と行き先「へ」は、どちらが先でもかまいません。",
    "alternatives": [
      "きょうとへでんしゃでいきました"
    ]
  },
  {
    "id": "N5_ORD_009",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：How much is this bag?",
    "target": "このかばんはいくらですか",
    "reading": "このかばんはいくらですか",
    "meaning": "How much is this bag?",
    "tokens": [
      "この",
      "かばんは",
      "いくら",
      "ですか",
      "なん"
    ],
    "audioText": "このかばんはいくらですか。",
    "explanation": "値段をたずねるときは「いくらですか」。"
  },
  {
    "id": "N5_ORD_010",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：I don't like fish very much.",
    "target": "さかなはあまりすきじゃありません",
    "reading": "さかなはあまりすきじゃありません",
    "meaning": "I don't like fish very much.",
    "tokens": [
      "さかなは",
      "あまり",
      "すきじゃ",
      "ありません",
      "とても"
    ],
    "audioText": "魚はあまり好きじゃありません。",
    "explanation": "「あまり〜ない」で、程度が低いことを表します。",
    "alternatives": [
      "あまりさかなはすきじゃありません"
    ]
  },
  {
    "id": "N5_ORD_011",
    "level": "N5",
    "category": "sentence",
    "prompt": "ならべかえてください：Let's go to the park together.",
    "target": "いっしょにこうえんへいきましょう",
    "reading": "いっしょにこうえんへいきましょう",
    "meaning": "Let's go to the park together.",
    "tokens": [
      "いっしょに",
      "こうえんへ",
      "いきましょう",
      "いきません"
    ],
    "audioText": "いっしょに公園へ行きましょう。",
    "explanation": "さそうときは「〜ましょう」。",
    "alternatives": [
      "こうえんへいっしょにいきましょう"
    ]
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
    "id": "N4_VOC_002",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{財布|さいふ}を＿＿＿しまいました。",
    "target": "なくして",
    "reading": "なくして",
    "meaning": "I lost my wallet.",
    "tokens": [
      "なくして",
      "なくなって",
      "こわれて",
      "きえて"
    ],
    "audioText": "財布をなくしてしまいました。",
    "explanation": "「〜を なくす」は他動詞、「〜が なくなる」は自動詞です。"
  },
  {
    "id": "N4_VOC_003",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{風|かぜ}で{窓|まど}が＿＿＿。",
    "target": "閉まりました",
    "reading": "しまりました",
    "meaning": "The window closed because of the wind.",
    "tokens": [
      "閉まりました",
      "閉めました",
      "開けました",
      "消しました"
    ],
    "audioText": "風で窓が閉まりました。",
    "explanation": "「〜が 閉まる」は自動詞、「〜を 閉める」は他動詞です。"
  },
  {
    "id": "N4_VOC_004",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{部屋|へや}の{電気|でんき}が＿＿＿います。",
    "target": "ついて",
    "reading": "ついて",
    "meaning": "The light in the room is on.",
    "tokens": [
      "ついて",
      "つけて",
      "けして",
      "おきて"
    ],
    "audioText": "部屋の電気がついています。",
    "explanation": "状態を表すときは自動詞「つく」＋「ています」です。"
  },
  {
    "id": "N4_VOC_005",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{日本|にほん}の{文化|ぶんか}に＿＿＿があります。",
    "target": "興味",
    "reading": "きょうみ",
    "meaning": "I'm interested in Japanese culture.",
    "tokens": [
      "興味",
      "趣味",
      "意見",
      "予定"
    ],
    "audioText": "日本の文化に興味があります。",
    "explanation": "「〜に 興味がある」で be interested in です。"
  },
  {
    "id": "N4_VOC_006",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{約束|やくそく}の{時間|じかん}に＿＿＿しまいました。",
    "target": "遅れて",
    "reading": "おくれて",
    "meaning": "I was late for the appointed time.",
    "tokens": [
      "遅れて",
      "間に合って",
      "遅くて",
      "過ぎて"
    ],
    "audioText": "約束の時間に遅れてしまいました。",
    "explanation": "時間に間に合わないことは「遅れる」です。"
  },
  {
    "id": "N4_VOC_007",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{熱|ねつ}があるので、{薬|くすり}を＿＿＿。",
    "target": "飲みました",
    "reading": "のみました",
    "meaning": "I had a fever, so I took medicine.",
    "tokens": [
      "飲みました",
      "食べました",
      "浴びました",
      "引きました"
    ],
    "audioText": "熱があるので、薬を飲みました。",
    "explanation": "日本語では薬は「飲む」と言います。"
  },
  {
    "id": "N4_VOC_008",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "かぜを＿＿＿、{学校|がっこう}を{休|やす}みました。",
    "target": "ひいて",
    "reading": "ひいて",
    "meaning": "I caught a cold and stayed home from school.",
    "tokens": [
      "ひいて",
      "とって",
      "もって",
      "うけて"
    ],
    "audioText": "かぜをひいて、学校を休みました。",
    "explanation": "「かぜを ひく」で catch a cold です。"
  },
  {
    "id": "N4_VOC_009",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{先生|せんせい}に{質問|しつもん}を＿＿＿。",
    "target": "しました",
    "reading": "しました",
    "meaning": "I asked the teacher a question.",
    "tokens": [
      "しました",
      "答えました",
      "なりました",
      "ありました"
    ],
    "audioText": "先生に質問をしました。",
    "explanation": "質問は「する」。答えるときは「質問に 答える」です。"
  },
  {
    "id": "N4_VOC_010",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{道|みち}が＿＿＿いて、{車|くるま}が{動|うご}きません。",
    "target": "混んで",
    "reading": "こんで",
    "meaning": "The road is crowded, and the cars aren't moving.",
    "tokens": [
      "混んで",
      "空いて",
      "開いて",
      "晴れて"
    ],
    "audioText": "道が混んでいて、車が動きません。",
    "explanation": "人や車が多いことは「混む」、少ないことは「空く」です。"
  },
  {
    "id": "N4_VOC_011",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{漢字|かんじ}の{読|よ}み{方|かた}を＿＿＿で{調|しら}べました。",
    "target": "辞書",
    "reading": "じしょ",
    "meaning": "I looked up how to read the kanji in a dictionary.",
    "tokens": [
      "辞書",
      "手帳",
      "地図",
      "切符"
    ],
    "audioText": "漢字の読み方を辞書で調べました。",
    "explanation": "言葉を調べるのは「辞書」です。"
  },
  {
    "id": "N4_VOC_012",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{空港|くうこう}へ{友|とも}だちを＿＿＿に{行|い}きます。",
    "target": "迎え",
    "reading": "むかえ",
    "meaning": "I'm going to the airport to pick up a friend.",
    "tokens": [
      "迎え",
      "迎えて",
      "迎える",
      "迎えた"
    ],
    "audioText": "空港へ友だちを迎えに行きます。",
    "explanation": "目的は「動詞ます形＋に 行く」です。"
  },
  {
    "id": "N4_VOC_013",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "この{川|かわ}は＿＿＿ので、{泳|およ}がないでください。",
    "target": "危ない",
    "reading": "あぶない",
    "meaning": "This river is dangerous, so please don't swim.",
    "tokens": [
      "危ない",
      "安全な",
      "静かな",
      "涼しい"
    ],
    "audioText": "この川は危ないので、泳がないでください。",
    "explanation": "泳いではいけない理由になるのは「危ない」です。"
  },
  {
    "id": "N4_VOC_014",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{次|つぎ}の{駅|えき}で{電車|でんしゃ}に＿＿＿。",
    "target": "乗りかえました",
    "reading": "のりかえました",
    "meaning": "I changed trains at the next station.",
    "tokens": [
      "乗りかえました",
      "降りました",
      "着きました",
      "出ました"
    ],
    "audioText": "次の駅で電車に乗りかえました。",
    "explanation": "「電車に 乗る／乗りかえる」、「電車を 降りる」と助詞が変わります。"
  },
  {
    "id": "N4_VOC_015",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{田中|たなか}さんは{会議|かいぎ}に＿＿＿しました。",
    "target": "出席",
    "reading": "しゅっせき",
    "meaning": "Mr. Tanaka attended the meeting.",
    "tokens": [
      "出席",
      "出発",
      "出張",
      "出身"
    ],
    "audioText": "田中さんは会議に出席しました。",
    "explanation": "会議や授業に出ることは「出席」です。"
  },
  {
    "id": "N4_VOC_016",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{夜|よる}{遅|おそ}くまで{起|お}きていたので、とても＿＿＿です。",
    "target": "眠い",
    "reading": "ねむい",
    "meaning": "I stayed up late, so I'm very sleepy.",
    "tokens": [
      "眠い",
      "痛い",
      "暇",
      "安い"
    ],
    "audioText": "夜遅くまで起きていたので、とても眠いです。",
    "explanation": "寝たい気持ちは「眠い」です。"
  },
  {
    "id": "N4_VOC_017",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{弟|おとうと}は{犬|いぬ}を＿＿＿います。",
    "target": "飼って",
    "reading": "かって",
    "meaning": "My younger brother keeps a dog.",
    "tokens": [
      "飼って",
      "作って",
      "植えて",
      "着て"
    ],
    "audioText": "弟は犬を飼っています。",
    "explanation": "ペットを育てることは「飼う」です。"
  },
  {
    "id": "N4_VOC_018",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "この{店|みせ}は{日曜日|にちようび}も＿＿＿います。",
    "target": "開いて",
    "reading": "あいて",
    "meaning": "This shop is open on Sundays too.",
    "tokens": [
      "開いて",
      "始めて",
      "起きて",
      "入って"
    ],
    "audioText": "この店は日曜日も開いています。",
    "explanation": "店が営業している状態は「開いている」です。"
  },
  {
    "id": "N4_VOC_019",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{庭|にわ}に{花|はな}を＿＿＿。",
    "target": "植えました",
    "reading": "うえました",
    "meaning": "I planted flowers in the garden.",
    "tokens": [
      "植えました",
      "建てました",
      "開きました",
      "生まれました"
    ],
    "audioText": "庭に花を植えました。",
    "explanation": "木や花を土に入れることは「植える」です。"
  },
  {
    "id": "N4_VOC_020",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{両親|りょうしん}に{手紙|てがみ}を＿＿＿。",
    "target": "送りました",
    "reading": "おくりました",
    "meaning": "I sent a letter to my parents.",
    "tokens": [
      "送りました",
      "届きました",
      "着きました",
      "戻りました"
    ],
    "audioText": "両親に手紙を送りました。",
    "explanation": "「〜に 〜を 送る」は他動詞。「届く」は自動詞です。"
  },
  {
    "id": "N4_VOC_021",
    "level": "N4",
    "category": "vocabulary",
    "prompt": "{夏休|なつやす}みの＿＿＿を{立|た}てました。",
    "target": "計画",
    "reading": "けいかく",
    "meaning": "I made plans for summer vacation.",
    "tokens": [
      "計画",
      "準備",
      "経験",
      "約束"
    ],
    "audioText": "夏休みの計画を立てました。",
    "explanation": "「計画を 立てる」で make a plan です。"
  },
  {
    "id": "N4_GRM_002",
    "level": "N4",
    "category": "grammar",
    "prompt": "{雨|あめ}が{降|ふ}り＿＿＿だから、{傘|かさ}を{持|も}って{行|い}きましょう。",
    "target": "そう",
    "reading": "そう",
    "meaning": "It looks like it's going to rain, so let's take an umbrella.",
    "tokens": [
      "そう",
      "よう",
      "みたい",
      "はず"
    ],
    "audioText": "雨が降りそうだから、傘を持って行きましょう。",
    "explanation": "見た様子から予想するときは「ます形＋そうだ」です。"
  },
  {
    "id": "N4_GRM_003",
    "level": "N4",
    "category": "grammar",
    "prompt": "{窓|まど}が{開|あ}けて＿＿＿。",
    "target": "あります",
    "reading": "あります",
    "meaning": "The window has been (left) open.",
    "tokens": [
      "あります",
      "います",
      "おきます",
      "しまいます"
    ],
    "audioText": "窓が開けてあります。",
    "explanation": "誰かがした結果の状態は「他動詞＋てあります」です。"
  },
  {
    "id": "N4_GRM_004",
    "level": "N4",
    "category": "grammar",
    "prompt": "{旅行|りょこう}の{前|まえ}に、ホテルを{予約|よやく}して＿＿＿。",
    "target": "おきます",
    "reading": "おきます",
    "meaning": "I'll book a hotel in advance before the trip.",
    "tokens": [
      "おきます",
      "くれます",
      "なります",
      "いります"
    ],
    "audioText": "旅行の前に、ホテルを予約しておきます。",
    "explanation": "準備のために前もってすることは「〜ておく」です。"
  },
  {
    "id": "N4_GRM_005",
    "level": "N4",
    "category": "grammar",
    "prompt": "{先生|せんせい}に{作文|さくぶん}を{直|なお}して＿＿＿。",
    "target": "もらいました",
    "reading": "もらいました",
    "meaning": "I had my teacher correct my essay.",
    "tokens": [
      "もらいました",
      "くれました",
      "あげました",
      "やりました"
    ],
    "audioText": "先生に作文を直してもらいました。",
    "explanation": "「（人）に 〜てもらう」で、してもらった恩恵を表します。"
  },
  {
    "id": "N4_GRM_006",
    "level": "N4",
    "category": "grammar",
    "prompt": "{友|とも}だちが{私|わたし}に{本|ほん}を＿＿＿。",
    "target": "くれました",
    "reading": "くれました",
    "meaning": "My friend gave me a book.",
    "tokens": [
      "くれました",
      "もらいました",
      "あげました",
      "さしあげました"
    ],
    "audioText": "友だちが私に本をくれました。",
    "explanation": "他の人が私にくれるときは「くれる」です。"
  },
  {
    "id": "N4_GRM_007",
    "level": "N4",
    "category": "grammar",
    "prompt": "{漢字|かんじ}が{読|よ}める＿＿＿なりました。",
    "target": "ように",
    "reading": "ように",
    "meaning": "I've become able to read kanji.",
    "tokens": [
      "ように",
      "ために",
      "そうに",
      "ばかりに"
    ],
    "audioText": "漢字が読めるようになりました。",
    "explanation": "能力や習慣の変化は「〜ようになる」です。"
  },
  {
    "id": "N4_GRM_008",
    "level": "N4",
    "category": "grammar",
    "prompt": "{留学|りゅうがく}する＿＿＿、お{金|かね}をためています。",
    "target": "ために",
    "reading": "ために",
    "meaning": "I'm saving money in order to study abroad.",
    "tokens": [
      "ために",
      "ように",
      "ながら",
      "たら"
    ],
    "audioText": "留学するために、お金をためています。",
    "explanation": "意志動詞の目的は「〜ために」、可能形などは「〜ように」です。"
  },
  {
    "id": "N4_GRM_009",
    "level": "N4",
    "category": "grammar",
    "prompt": "{音楽|おんがく}を{聞|き}き＿＿＿、{勉強|べんきょう}します。",
    "target": "ながら",
    "reading": "ながら",
    "meaning": "I study while listening to music.",
    "tokens": [
      "ながら",
      "たら",
      "ので",
      "のに"
    ],
    "audioText": "音楽を聞きながら、勉強します。",
    "explanation": "二つの動作を同時にするときは「ます形＋ながら」です。"
  },
  {
    "id": "N4_GRM_010",
    "level": "N4",
    "category": "grammar",
    "prompt": "{春|はる}に＿＿＿、{桜|さくら}が{咲|さ}きます。",
    "target": "なると",
    "reading": "なると",
    "meaning": "When spring comes, the cherry blossoms bloom.",
    "tokens": [
      "なると",
      "なるのに",
      "なっても",
      "なるまで"
    ],
    "audioText": "春になると、桜が咲きます。",
    "explanation": "自然・必然の結果は「〜と」で表します。"
  },
  {
    "id": "N4_GRM_011",
    "level": "N4",
    "category": "grammar",
    "prompt": "{安|やす}かったら{買|か}います。でも、{高|たか}＿＿＿、{買|か}いません。",
    "target": "かったら",
    "reading": "かったら",
    "meaning": "If it's cheap I'll buy it, but if it's expensive I won't.",
    "tokens": [
      "かったら",
      "いたら",
      "くたら",
      "かれば"
    ],
    "audioText": "安かったら買います。でも、高かったら、買いません。",
    "explanation": "い形容詞の条件は「〜かったら」です。"
  },
  {
    "id": "N4_GRM_012",
    "level": "N4",
    "category": "grammar",
    "prompt": "{薬|くすり}を{飲|の}んだ＿＿＿、まだ{熱|ねつ}が{下|さ}がりません。",
    "target": "のに",
    "reading": "のに",
    "meaning": "Even though I took medicine, my fever hasn't gone down.",
    "tokens": [
      "のに",
      "ので",
      "から",
      "ために"
    ],
    "audioText": "薬を飲んだのに、まだ熱が下がりません。",
    "explanation": "予想と違う結果は「〜のに」で表します。"
  },
  {
    "id": "N4_GRM_013",
    "level": "N4",
    "category": "grammar",
    "prompt": "{明日|あした}は{雨|あめ}が{降|ふ}る＿＿＿しれません。",
    "target": "かも",
    "reading": "かも",
    "meaning": "It might rain tomorrow.",
    "tokens": [
      "かも",
      "から",
      "ので",
      "はず"
    ],
    "audioText": "明日は雨が降るかもしれません。",
    "explanation": "可能性は「〜かもしれません」です。"
  },
  {
    "id": "N4_GRM_014",
    "level": "N4",
    "category": "grammar",
    "prompt": "{先生|せんせい}の{話|はなし}によると、{来週|らいしゅう}テストがある＿＿＿です。",
    "target": "そう",
    "reading": "そう",
    "meaning": "According to the teacher, there will be a test next week.",
    "tokens": [
      "そう",
      "こと",
      "ため",
      "つもり"
    ],
    "audioText": "先生の話によると、来週テストがあるそうです。",
    "explanation": "伝聞は「普通形＋そうです」。「〜によると」とよくいっしょに使います。"
  },
  {
    "id": "N4_GRM_015",
    "level": "N4",
    "category": "grammar",
    "prompt": "{来年|らいねん}、{日本|にほん}へ{行|い}く＿＿＿です。",
    "target": "つもり",
    "reading": "つもり",
    "meaning": "I intend to go to Japan next year.",
    "tokens": [
      "つもり",
      "ため",
      "ながら",
      "ので"
    ],
    "audioText": "来年、日本へ行くつもりです。",
    "explanation": "予定・意志は「辞書形＋つもりです」。"
  },
  {
    "id": "N4_GRM_016",
    "level": "N4",
    "category": "grammar",
    "prompt": "{妹|いもうと}に{部屋|へや}を{掃除|そうじ}＿＿＿。",
    "target": "させました",
    "reading": "させました",
    "meaning": "I made my younger sister clean the room.",
    "tokens": [
      "させました",
      "しました",
      "しています",
      "できました"
    ],
    "audioText": "妹に部屋を掃除させました。",
    "explanation": "人に何かをさせるのは使役形「〜させる」です。"
  },
  {
    "id": "N4_GRM_017",
    "level": "N4",
    "category": "grammar",
    "prompt": "{電車|でんしゃ}の{中|なか}で{足|あし}を＿＿＿。",
    "target": "踏まれました",
    "reading": "ふまれました",
    "meaning": "Someone stepped on my foot on the train.",
    "tokens": [
      "踏まれました",
      "踏ませました",
      "踏めました",
      "踏みましょう"
    ],
    "audioText": "電車の中で足を踏まれました。",
    "explanation": "迷惑を受けたことは受身形「〜れる／られる」で表します。"
  },
  {
    "id": "N4_GRM_018",
    "level": "N4",
    "category": "grammar",
    "prompt": "この{漢字|かんじ}の{読|よ}み{方|かた}を{教|おし}えて＿＿＿ませんか。",
    "target": "くれ",
    "reading": "くれ",
    "meaning": "Could you tell me how to read this kanji?",
    "tokens": [
      "くれ",
      "あげ",
      "やり",
      "さしあげ"
    ],
    "audioText": "この漢字の読み方を教えてくれませんか。",
    "explanation": "ていねいな依頼は「〜てくれませんか」です。"
  },
  {
    "id": "N4_GRM_019",
    "level": "N4",
    "category": "grammar",
    "prompt": "{父|ちち}は{今|いま}、{新聞|しんぶん}を{読|よ}んで＿＿＿。",
    "target": "います",
    "reading": "います",
    "meaning": "My father is reading the newspaper now.",
    "tokens": [
      "います",
      "あります",
      "なります",
      "きます"
    ],
    "audioText": "父は今、新聞を読んでいます。",
    "explanation": "進行中の動作は「〜ています」です。"
  },
  {
    "id": "N4_GRM_020",
    "level": "N4",
    "category": "grammar",
    "prompt": "{宿題|しゅくだい}を{全部|ぜんぶ}{忘|わす}れて＿＿＿。",
    "target": "しまいました",
    "reading": "しまいました",
    "meaning": "I completely forgot my homework.",
    "tokens": [
      "しまいました",
      "おきました",
      "ありました",
      "みました"
    ],
    "audioText": "宿題を全部忘れてしまいました。",
    "explanation": "残念な気持ちや完了は「〜てしまう」で表します。"
  },
  {
    "id": "N4_GRM_021",
    "level": "N4",
    "category": "grammar",
    "prompt": "{新|あたら}しいレストランに{行|い}って＿＿＿たいです。",
    "target": "み",
    "reading": "み",
    "meaning": "I want to try going to the new restaurant.",
    "tokens": [
      "み",
      "あり",
      "くれ",
      "なり"
    ],
    "audioText": "新しいレストランに行ってみたいです。",
    "explanation": "試しにすることは「〜てみる」です。"
  },
  {
    "id": "N4_GRM_022",
    "level": "N4",
    "category": "grammar",
    "prompt": "{富士山|ふじさん}に{登|のぼ}った＿＿＿があります。",
    "target": "こと",
    "reading": "こと",
    "meaning": "I have climbed Mt. Fuji.",
    "tokens": [
      "こと",
      "もの",
      "ところ",
      "はず"
    ],
    "audioText": "富士山に登ったことがあります。",
    "explanation": "経験は「た形＋ことがある」です。"
  },
  {
    "id": "N4_GRM_023",
    "level": "N4",
    "category": "grammar",
    "prompt": "{今|いま}、{昼|ひる}ごはんを{食|た}べた＿＿＿です。",
    "target": "ところ",
    "reading": "ところ",
    "meaning": "I have just eaten lunch.",
    "tokens": [
      "ところ",
      "こと",
      "ながら",
      "まで"
    ],
    "audioText": "今、昼ごはんを食べたところです。",
    "explanation": "動作が終わった直後は「た形＋ところです」。"
  },
  {
    "id": "N4_GRM_024",
    "level": "N4",
    "category": "grammar",
    "prompt": "{電気|でんき}を{消|け}さ＿＿＿{寝|ね}てしまいました。",
    "target": "ないで",
    "reading": "ないで",
    "meaning": "I fell asleep without turning off the light.",
    "tokens": [
      "ないで",
      "なくて",
      "ないと",
      "なければ"
    ],
    "audioText": "電気を消さないで寝てしまいました。",
    "explanation": "「〜しないで〜する」で without doing です。"
  },
  {
    "id": "N4_GRM_025",
    "level": "N4",
    "category": "grammar",
    "prompt": "{寒|さむ}い＿＿＿、{上着|うわぎ}を{着|き}てください。",
    "target": "なら",
    "reading": "なら",
    "meaning": "If you're cold, please put on a jacket.",
    "tokens": [
      "なら",
      "のに",
      "ながら",
      "までに"
    ],
    "audioText": "寒いなら、上着を着てください。",
    "explanation": "相手の状況を受けてアドバイスするときは「〜なら」です。"
  },
  {
    "id": "N4_GRM_026",
    "level": "N4",
    "category": "grammar",
    "prompt": "この{問題|もんだい}は{難|むずか}しすぎて、{私|わたし}には＿＿＿。",
    "target": "わかりません",
    "reading": "わかりません",
    "meaning": "This problem is too difficult; I don't understand it.",
    "tokens": [
      "わかりません",
      "わかります",
      "わかりたい",
      "わかってください"
    ],
    "audioText": "この問題は難しすぎて、私にはわかりません。",
    "explanation": "「〜すぎて」は程度が高すぎてよくない結果になることを表します。"
  },
  {
    "id": "N4_GRM_027",
    "level": "N4",
    "category": "grammar",
    "prompt": "{弟|おとうと}は{野菜|やさい}を{食|た}べ＿＿＿がりません。",
    "target": "た",
    "reading": "た",
    "meaning": "My younger brother doesn't want to eat vegetables.",
    "tokens": [
      "た",
      "たい",
      "ほし",
      "よう"
    ],
    "audioText": "弟は野菜を食べたがりません。",
    "explanation": "第三者の希望は「〜たがる」で表します。"
  },
  {
    "id": "N4_GRM_028",
    "level": "N4",
    "category": "grammar",
    "prompt": "{話|はな}し{方|かた}が{速|はや}すぎて、＿＿＿にくいです。",
    "target": "聞き取り",
    "reading": "ききとり",
    "meaning": "They speak too fast, so it's hard to catch.",
    "tokens": [
      "聞き取り",
      "聞き取る",
      "聞き取って",
      "聞き取れ"
    ],
    "audioText": "話し方が速すぎて、聞き取りにくいです。",
    "explanation": "「ます形＋にくい」で、〜するのが難しいことを表します。"
  },
  {
    "id": "N4_ORD_002",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：I have never been to Hokkaido.",
    "target": "{北海道|ほっかいどう}に{行|い}ったことがありません",
    "reading": "北海道に行ったことがありません",
    "meaning": "I have never been to Hokkaido.",
    "tokens": [
      "{北海道|ほっかいどう}に",
      "{行|い}った",
      "ことが",
      "ありません",
      "ところが"
    ],
    "audioText": "北海道に行ったことがありません。",
    "explanation": "経験は「た形＋ことがある／ない」です。"
  },
  {
    "id": "N4_ORD_003",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：Please don't take photos here.",
    "target": "ここで{写真|しゃしん}を{撮|と}らないでください",
    "reading": "ここで写真を撮らないでください",
    "meaning": "Please don't take photos here.",
    "tokens": [
      "ここで",
      "{写真|しゃしん}を",
      "{撮|と}らないで",
      "ください",
      "{撮|と}って"
    ],
    "audioText": "ここで写真を撮らないでください。",
    "explanation": "禁止のお願いは「〜ないでください」。",
    "alternatives": [
      "{写真|しゃしん}をここで{撮|と}らないでください"
    ]
  },
  {
    "id": "N4_ORD_004",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：It looks like it's going to rain.",
    "target": "{雨|あめ}が{降|ふ}りそうです",
    "reading": "雨が降りそうです",
    "meaning": "It looks like it's going to rain.",
    "tokens": [
      "{雨|あめ}が",
      "{降|ふ}り",
      "そうです",
      "ようです"
    ],
    "audioText": "雨が降りそうです。",
    "explanation": "様子からの予想は「ます形＋そうです」。"
  },
  {
    "id": "N4_ORD_005",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：My teacher lent me a book.",
    "target": "{先生|せんせい}が{本|ほん}を{貸|か}してくれました",
    "reading": "先生が本を貸してくれました",
    "meaning": "My teacher lent me a book.",
    "tokens": [
      "{先生|せんせい}が",
      "{本|ほん}を",
      "{貸|か}して",
      "くれました",
      "もらいました"
    ],
    "audioText": "先生が本を貸してくれました。",
    "explanation": "「（人）が 〜てくれる」で、私のためにしてくれたことを表します。",
    "alternatives": [
      "{本|ほん}を{先生|せんせい}が{貸|か}してくれました"
    ]
  },
  {
    "id": "N4_ORD_006",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：I want to become able to speak Japanese.",
    "target": "{日本語|にほんご}が{話|はな}せるようになりたいです",
    "reading": "日本語が話せるようになりたいです",
    "meaning": "I want to become able to speak Japanese.",
    "tokens": [
      "{日本語|にほんご}が",
      "{話|はな}せる",
      "ように",
      "なりたいです",
      "ために"
    ],
    "audioText": "日本語が話せるようになりたいです。",
    "explanation": "「可能形＋ようになる」で能力の変化を表します。"
  },
  {
    "id": "N4_ORD_007",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：I left my umbrella on the train.",
    "target": "{電車|でんしゃ}に{傘|かさ}を{忘|わす}れてしまいました",
    "reading": "電車に傘を忘れてしまいました",
    "meaning": "I left my umbrella on the train.",
    "tokens": [
      "{電車|でんしゃ}に",
      "{傘|かさ}を",
      "{忘|わす}れて",
      "しまいました",
      "おいて"
    ],
    "audioText": "電車に傘を忘れてしまいました。",
    "explanation": "残念な気持ちは「〜てしまいました」。",
    "alternatives": [
      "{傘|かさ}を{電車|でんしゃ}に{忘|わす}れてしまいました"
    ]
  },
  {
    "id": "N4_ORD_008",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：Please close the window before you go out.",
    "target": "{出|で}かける{前|まえ}に{窓|まど}を{閉|し}めてください",
    "reading": "出かける前に窓を閉めてください",
    "meaning": "Please close the window before you go out.",
    "tokens": [
      "{出|で}かける",
      "{前|まえ}に",
      "{窓|まど}を",
      "{閉|し}めてください",
      "{後|あと}で"
    ],
    "audioText": "出かける前に窓を閉めてください。",
    "explanation": "「辞書形＋前に」で before doing です。",
    "alternatives": [
      "{窓|まど}を{出|で}かける{前|まえ}に{閉|し}めてください"
    ]
  },
  {
    "id": "N4_ORD_009",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：Even if it rains, I will go.",
    "target": "{雨|あめ}が{降|ふ}っても{行|い}きます",
    "reading": "雨が降っても行きます",
    "meaning": "Even if it rains, I will go.",
    "tokens": [
      "{雨|あめ}が",
      "{降|ふ}っても",
      "{行|い}きます",
      "{降|ふ}ったら"
    ],
    "audioText": "雨が降っても行きます。",
    "explanation": "逆接の条件は「〜ても」です。"
  },
  {
    "id": "N4_ORD_010",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：This bag is easy to use.",
    "target": "このかばんは{使|つか}いやすいです",
    "reading": "このかばんは使いやすいです",
    "meaning": "This bag is easy to use.",
    "tokens": [
      "この",
      "かばんは",
      "{使|つか}い",
      "やすいです",
      "にくいです"
    ],
    "audioText": "このかばんは使いやすいです。",
    "explanation": "「ます形＋やすい」で、〜するのが簡単なことを表します。"
  },
  {
    "id": "N4_ORD_011",
    "level": "N4",
    "category": "sentence",
    "prompt": "ならべかえてください：I'll buy drinks in advance.",
    "target": "{飲|の}み{物|もの}を{買|か}っておきます",
    "reading": "飲み物を買っておきます",
    "meaning": "I'll buy drinks in advance.",
    "tokens": [
      "{飲|の}み{物|もの}を",
      "{買|か}って",
      "おきます",
      "あります"
    ],
    "audioText": "飲み物を買っておきます。",
    "explanation": "前もって準備することは「〜ておく」です。"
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
    "id": "N3_VOC_002",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{彼|かれ}はいつも{約束|やくそく}を＿＿＿ので、{信用|しんよう}できる。",
    "target": "守る",
    "reading": "まもる",
    "meaning": "He always keeps his promises, so he can be trusted.",
    "tokens": [
      "守る",
      "破る",
      "決める",
      "預ける"
    ],
    "audioText": "彼はいつも約束を守るので、信用できる。",
    "explanation": "「約束を守る」は keep a promise、「破る」は break です。"
  },
  {
    "id": "N3_VOC_003",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{試合|しあい}に{負|ま}けて、とても＿＿＿。",
    "target": "くやしい",
    "reading": "くやしい",
    "meaning": "I lost the match and feel really frustrated.",
    "tokens": [
      "くやしい",
      "うらやましい",
      "なつかしい",
      "もったいない"
    ],
    "audioText": "試合に負けて、とてもくやしい。",
    "explanation": "負けたり失敗したりして残念で腹立たしい気持ちは「くやしい」。"
  },
  {
    "id": "N3_VOC_004",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{子|こ}どものころの{写真|しゃしん}を{見|み}て、＿＿＿{気持|きも}ちになった。",
    "target": "なつかしい",
    "reading": "なつかしい",
    "meaning": "Looking at childhood photos made me feel nostalgic.",
    "tokens": [
      "なつかしい",
      "くやしい",
      "あやしい",
      "ずるい"
    ],
    "audioText": "子どものころの写真を見て、なつかしい気持ちになった。",
    "explanation": "昔を思い出していい気持ちになることは「なつかしい」。"
  },
  {
    "id": "N3_VOC_005",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{誰|だれ}もいない{部屋|へや}の{電気|でんき}をつけたままにするのは＿＿＿。",
    "target": "もったいない",
    "reading": "もったいない",
    "meaning": "Leaving the light on in an empty room is wasteful.",
    "tokens": [
      "もったいない",
      "なつかしい",
      "おとなしい",
      "したしい"
    ],
    "audioText": "誰もいない部屋の電気をつけたままにするのはもったいない。",
    "explanation": "むだにするのが惜しいことは「もったいない」。"
  },
  {
    "id": "N3_VOC_006",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{会議|かいぎ}の{資料|しりょう}を＿＿＿しておいてください。",
    "target": "用意",
    "reading": "ようい",
    "meaning": "Please prepare the materials for the meeting.",
    "tokens": [
      "用意",
      "用事",
      "意見",
      "予報"
    ],
    "audioText": "会議の資料を用意しておいてください。",
    "explanation": "前もってそろえることは「用意する」。"
  },
  {
    "id": "N3_VOC_007",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{台風|たいふう}の＿＿＿で、{電車|でんしゃ}が{止|と}まった。",
    "target": "影響",
    "reading": "えいきょう",
    "meaning": "The trains stopped because of the typhoon's effects.",
    "tokens": [
      "影響",
      "印象",
      "材料",
      "感想"
    ],
    "audioText": "台風の影響で、電車が止まった。",
    "explanation": "あるものが他に変化を与えることは「影響」。"
  },
  {
    "id": "N3_VOC_008",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "このレストランは{人気|にんき}があるので、＿＿＿したほうがいい。",
    "target": "予約",
    "reading": "よやく",
    "meaning": "This restaurant is popular, so you'd better make a reservation.",
    "tokens": [
      "予約",
      "予報",
      "返事",
      "記録"
    ],
    "audioText": "このレストランは人気があるので、予約したほうがいい。",
    "explanation": "席を前もって取っておくことは「予約」。"
  },
  {
    "id": "N3_VOC_009",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{彼女|かのじょ}は{明|あか}るくて＿＿＿な{性格|せいかく}だ。",
    "target": "積極的",
    "reading": "せっきょくてき",
    "meaning": "She is cheerful and proactive.",
    "tokens": [
      "積極的",
      "消極的",
      "部分的",
      "一時的"
    ],
    "audioText": "彼女は明るくて積極的な性格だ。",
    "explanation": "自分から進んで行動するのは「積極的」、反対は「消極的」。"
  },
  {
    "id": "N3_VOC_010",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{書類|しょるい}に{名前|なまえ}と{住所|じゅうしょ}を＿＿＿してください。",
    "target": "記入",
    "reading": "きにゅう",
    "meaning": "Please fill in your name and address on the form.",
    "tokens": [
      "記入",
      "記録",
      "記憶",
      "記念"
    ],
    "audioText": "書類に名前と住所を記入してください。",
    "explanation": "用紙に書き込むことは「記入」。"
  },
  {
    "id": "N3_VOC_011",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{新|あたら}しい{仕事|しごと}にもう＿＿＿。",
    "target": "慣れた",
    "reading": "なれた",
    "meaning": "I've already gotten used to my new job.",
    "tokens": [
      "慣れた",
      "慣らした",
      "似た",
      "離れた"
    ],
    "audioText": "新しい仕事にもう慣れた。",
    "explanation": "「〜に 慣れる」で get used to です。"
  },
  {
    "id": "N3_VOC_012",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{熱|あつ}いスープを{飲|の}んで、{舌|した}を＿＿＿してしまった。",
    "target": "やけど",
    "reading": "やけど",
    "meaning": "I burned my tongue drinking hot soup.",
    "tokens": [
      "やけど",
      "かぜ",
      "せき",
      "ねぼう"
    ],
    "audioText": "熱いスープを飲んで、舌をやけどしてしまった。",
    "explanation": "熱いものでけがをすることは「やけど」。"
  },
  {
    "id": "N3_VOC_013",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{駅|えき}までの{道|みち}を＿＿＿{教|おし}えてもらった。",
    "target": "詳しく",
    "reading": "くわしく",
    "meaning": "I was told the way to the station in detail.",
    "tokens": [
      "詳しく",
      "激しく",
      "険しく",
      "怪しく"
    ],
    "audioText": "駅までの道を詳しく教えてもらった。",
    "explanation": "細かいところまでよくわかるように、は「詳しく」。"
  },
  {
    "id": "N3_VOC_014",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{彼|かれ}は{約束|やくそく}の{時間|じかん}に＿＿＿{来|き}たことがない。",
    "target": "一度も",
    "reading": "いちども",
    "meaning": "He has never once come on time.",
    "tokens": [
      "一度も",
      "一度に",
      "一度で",
      "一気に"
    ],
    "audioText": "彼は約束の時間に一度も来たことがない。",
    "explanation": "「一度も〜ない」で not even once です。"
  },
  {
    "id": "N3_VOC_015",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "この{薬|くすり}はよく＿＿＿ので、すぐ{治|なお}りますよ。",
    "target": "効く",
    "reading": "きく",
    "meaning": "This medicine works well, so you'll get better soon.",
    "tokens": [
      "効く",
      "済む",
      "通る",
      "守る"
    ],
    "audioText": "この薬はよく効くので、すぐ治りますよ。",
    "explanation": "薬に効果があることは「効く」。"
  },
  {
    "id": "N3_VOC_016",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{夜中|よなか}に{大|おお}きな{音|おと}がして、＿＿＿した。",
    "target": "びっくり",
    "reading": "びっくり",
    "meaning": "There was a loud noise in the middle of the night, and I was startled.",
    "tokens": [
      "びっくり",
      "にっこり",
      "ゆっくり",
      "すっきり"
    ],
    "audioText": "夜中に大きな音がして、びっくりした。",
    "explanation": "急なことに驚くのは「びっくりする」。"
  },
  {
    "id": "N3_VOC_017",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{部屋|へや}を{片付|かたづ}けたら、＿＿＿した。",
    "target": "すっきり",
    "reading": "すっきり",
    "meaning": "After tidying the room, I felt refreshed.",
    "tokens": [
      "すっきり",
      "びっくり",
      "がっかり",
      "うっかり"
    ],
    "audioText": "部屋を片付けたら、すっきりした。",
    "explanation": "じゃまなものがなくなって気持ちがいいのは「すっきり」。"
  },
  {
    "id": "N3_VOC_018",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "＿＿＿して{傘|かさ}を{電車|でんしゃ}に{忘|わす}れてしまった。",
    "target": "うっかり",
    "reading": "うっかり",
    "meaning": "I carelessly left my umbrella on the train.",
    "tokens": [
      "うっかり",
      "はっきり",
      "しっかり",
      "ぴったり"
    ],
    "audioText": "うっかりして傘を電車に忘れてしまった。",
    "explanation": "注意が足りずにミスをするのは「うっかり」。"
  },
  {
    "id": "N3_VOC_019",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{楽|たの}しみにしていた{旅行|りょこう}が{中止|ちゅうし}になって、＿＿＿した。",
    "target": "がっかり",
    "reading": "がっかり",
    "meaning": "I was disappointed that the trip I'd looked forward to was cancelled.",
    "tokens": [
      "がっかり",
      "うっかり",
      "すっかり",
      "はっきり"
    ],
    "audioText": "楽しみにしていた旅行が中止になって、がっかりした。",
    "explanation": "期待どおりにならず残念なのは「がっかり」。"
  },
  {
    "id": "N3_VOC_020",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "このくつは{私|わたし}の{足|あし}に＿＿＿だ。",
    "target": "ぴったり",
    "reading": "ぴったり",
    "meaning": "These shoes fit my feet perfectly.",
    "tokens": [
      "ぴったり",
      "そっくり",
      "すっかり",
      "ぐっすり"
    ],
    "audioText": "このくつは私の足にぴったりだ。",
    "explanation": "大きさなどがちょうど合うのは「ぴったり」。"
  },
  {
    "id": "N3_VOC_021",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{疲|つか}れていたので、{朝|あさ}まで＿＿＿{眠|ねむ}った。",
    "target": "ぐっすり",
    "reading": "ぐっすり",
    "meaning": "I was tired, so I slept soundly until morning.",
    "tokens": [
      "ぐっすり",
      "ぴったり",
      "ずっしり",
      "ぎっしり"
    ],
    "audioText": "疲れていたので、朝までぐっすり眠った。",
    "explanation": "深くよく眠るようすは「ぐっすり」。"
  },
  {
    "id": "N3_VOC_022",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{彼|かれ}はお{父|とう}さんに＿＿＿だ。",
    "target": "そっくり",
    "reading": "そっくり",
    "meaning": "He looks exactly like his father.",
    "tokens": [
      "そっくり",
      "ぴったり",
      "がっかり",
      "すっかり"
    ],
    "audioText": "彼はお父さんにそっくりだ。",
    "explanation": "とてもよく似ているのは「そっくり」。"
  },
  {
    "id": "N3_VOC_023",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{雪|ゆき}が{降|ふ}って、{町|まち}が＿＿＿{白|しろ}くなった。",
    "target": "すっかり",
    "reading": "すっかり",
    "meaning": "It snowed and the town turned completely white.",
    "tokens": [
      "すっかり",
      "うっかり",
      "しっかり",
      "がっかり"
    ],
    "audioText": "雪が降って、町がすっかり白くなった。",
    "explanation": "全部・完全に変わるようすは「すっかり」。"
  },
  {
    "id": "N3_VOC_024",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{彼|かれ}の{説明|せつめい}は＿＿＿していて、わかりやすい。",
    "target": "はっきり",
    "reading": "はっきり",
    "meaning": "His explanation is clear and easy to understand.",
    "tokens": [
      "はっきり",
      "うっかり",
      "がっかり",
      "びっくり"
    ],
    "audioText": "彼の説明ははっきりしていて、わかりやすい。",
    "explanation": "あいまいでなく明確なのは「はっきり」。"
  },
  {
    "id": "N3_VOC_025",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{新|あたら}しい{商品|しょうひん}を{開発|かいはつ}するために、{客|きゃく}の＿＿＿を{調査|ちょうさ}した。",
    "target": "ニーズ",
    "reading": "ニーズ",
    "meaning": "We surveyed customer needs to develop a new product.",
    "tokens": [
      "ニーズ",
      "マナー",
      "ルール",
      "ミス"
    ],
    "audioText": "新しい商品を開発するために、客のニーズを調査した。",
    "explanation": "必要としていること（needs）は「ニーズ」。"
  },
  {
    "id": "N3_VOC_026",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{年|とし}を{取|と}った{両親|りょうしん}の＿＿＿をする。",
    "target": "世話",
    "reading": "せわ",
    "meaning": "I take care of my elderly parents.",
    "tokens": [
      "世話",
      "世間",
      "世紀",
      "手間"
    ],
    "audioText": "年を取った両親の世話をする。",
    "explanation": "面倒を見ることは「世話をする」。"
  },
  {
    "id": "N3_VOC_027",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{面接|めんせつ}の{前|まえ}は、とても＿＿＿する。",
    "target": "緊張",
    "reading": "きんちょう",
    "meaning": "I get very nervous before an interview.",
    "tokens": [
      "緊張",
      "安心",
      "満足",
      "感動"
    ],
    "audioText": "面接の前は、とても緊張する。",
    "explanation": "心や体がかたくなることは「緊張する」。"
  },
  {
    "id": "N3_VOC_028",
    "level": "N3",
    "category": "vocabulary",
    "prompt": "{書|か}いた{作文|さくぶん}を{先生|せんせい}に＿＿＿してもらった。",
    "target": "チェック",
    "reading": "チェック",
    "meaning": "I had my teacher check my essay.",
    "tokens": [
      "チェック",
      "ミス",
      "ルール",
      "セール"
    ],
    "audioText": "書いた作文を先生にチェックしてもらった。",
    "explanation": "確認することは「チェックする」。"
  },
  {
    "id": "N3_GRM_003",
    "level": "N3",
    "category": "grammar",
    "prompt": "{雨|あめ}が{降|ふ}っている＿＿＿、{試合|しあい}は{行|おこな}われた。",
    "target": "にもかかわらず",
    "reading": "にもかかわらず",
    "meaning": "Despite the rain, the match was held.",
    "tokens": [
      "にもかかわらず",
      "ばかりか",
      "おかげで",
      "せいで"
    ],
    "audioText": "雨が降っているにもかかわらず、試合は行われた。",
    "explanation": "「〜にもかかわらず」：〜なのに（予想に反する結果）。"
  },
  {
    "id": "N3_GRM_004",
    "level": "N3",
    "category": "grammar",
    "prompt": "{先生|せんせい}の＿＿＿、{試験|しけん}に{合格|ごうかく}できました。",
    "target": "おかげで",
    "reading": "おかげで",
    "meaning": "Thanks to my teacher, I was able to pass the exam.",
    "tokens": [
      "おかげで",
      "せいで",
      "くせに",
      "わりに"
    ],
    "audioText": "先生のおかげで、試験に合格できました。",
    "explanation": "いい結果の原因は「おかげで」、悪い結果は「せいで」。"
  },
  {
    "id": "N3_GRM_005",
    "level": "N3",
    "category": "grammar",
    "prompt": "{寝坊|ねぼう}した＿＿＿、{授業|じゅぎょう}に{遅|おく}れた。",
    "target": "せいで",
    "reading": "せいで",
    "meaning": "Because I overslept, I was late for class.",
    "tokens": [
      "せいで",
      "おかげで",
      "ついでに",
      "たびに"
    ],
    "audioText": "寝坊したせいで、授業に遅れた。",
    "explanation": "悪い結果の原因は「〜せいで」。"
  },
  {
    "id": "N3_GRM_006",
    "level": "N3",
    "category": "grammar",
    "prompt": "{知|し}っている＿＿＿、{教|おし}えてくれなかった。",
    "target": "くせに",
    "reading": "くせに",
    "meaning": "Even though he knew, he didn't tell me.",
    "tokens": [
      "くせに",
      "おかげで",
      "ついでに",
      "とおりに"
    ],
    "audioText": "知っているくせに、教えてくれなかった。",
    "explanation": "「〜くせに」は不満や非難をこめた「〜のに」。"
  },
  {
    "id": "N3_GRM_007",
    "level": "N3",
    "category": "grammar",
    "prompt": "{駅|えき}に{行|い}く＿＿＿、{郵便局|ゆうびんきょく}で{手紙|てがみ}を{出|だ}した。",
    "target": "ついでに",
    "reading": "ついでに",
    "meaning": "On my way to the station, I also mailed a letter at the post office.",
    "tokens": [
      "ついでに",
      "くせに",
      "せいで",
      "ように"
    ],
    "audioText": "駅に行くついでに、郵便局で手紙を出した。",
    "explanation": "何かをする機会を利用して別のこともするのは「ついでに」。"
  },
  {
    "id": "N3_GRM_008",
    "level": "N3",
    "category": "grammar",
    "prompt": "この{写真|しゃしん}を{見|み}る＿＿＿、{故郷|ふるさと}を{思|おも}い{出|だ}す。",
    "target": "たびに",
    "reading": "たびに",
    "meaning": "Every time I see this photo, I remember my hometown.",
    "tokens": [
      "たびに",
      "くせに",
      "せいで",
      "わりに"
    ],
    "audioText": "この写真を見るたびに、故郷を思い出す。",
    "explanation": "「〜たびに」：〜するときはいつも。"
  },
  {
    "id": "N3_GRM_009",
    "level": "N3",
    "category": "grammar",
    "prompt": "この{店|みせ}の{料理|りょうり}は{値段|ねだん}の＿＿＿おいしい。",
    "target": "わりに",
    "reading": "わりに",
    "meaning": "The food at this shop is delicious for the price.",
    "tokens": [
      "わりに",
      "せいで",
      "くせに",
      "おかげで"
    ],
    "audioText": "この店の料理は値段のわりにおいしい。",
    "explanation": "「〜わりに」：〜から予想されるより。"
  },
  {
    "id": "N3_GRM_010",
    "level": "N3",
    "category": "grammar",
    "prompt": "{説明書|せつめいしょ}に{書|か}いてある＿＿＿{組|く}み{立|た}ててください。",
    "target": "とおりに",
    "reading": "とおりに",
    "meaning": "Please assemble it as written in the manual.",
    "tokens": [
      "とおりに",
      "ばかりに",
      "くせに",
      "うちに"
    ],
    "audioText": "説明書に書いてあるとおりに組み立ててください。",
    "explanation": "「〜とおりに」：〜と同じように。"
  },
  {
    "id": "N3_GRM_011",
    "level": "N3",
    "category": "grammar",
    "prompt": "{暗|くら}くならない＿＿＿{帰|かえ}りましょう。",
    "target": "うちに",
    "reading": "うちに",
    "meaning": "Let's go home before it gets dark.",
    "tokens": [
      "うちに",
      "あいだ",
      "ところに",
      "たびに"
    ],
    "audioText": "暗くならないうちに帰りましょう。",
    "explanation": "「〜ないうちに」：〜になる前に（状態が変わる前に）。"
  },
  {
    "id": "N3_GRM_012",
    "level": "N3",
    "category": "grammar",
    "prompt": "{日本|にほん}に{住|す}んでいる＿＿＿、{一度|いちど}{富士山|ふじさん}に{登|のぼ}りたい。",
    "target": "うちに",
    "reading": "うちに",
    "meaning": "While I live in Japan, I want to climb Mt. Fuji once.",
    "tokens": [
      "うちに",
      "くせに",
      "ために",
      "とたんに"
    ],
    "audioText": "日本に住んでいるうちに、一度富士山に登りたい。",
    "explanation": "「〜うちに」：その状態が続いている間に。"
  },
  {
    "id": "N3_GRM_013",
    "level": "N3",
    "category": "grammar",
    "prompt": "ドアを{開|あ}けた＿＿＿、{猫|ねこ}が{飛|と}び{出|だ}してきた。",
    "target": "とたん",
    "reading": "とたん",
    "meaning": "The moment I opened the door, a cat jumped out.",
    "tokens": [
      "とたん",
      "ついでに",
      "くせに",
      "わりに"
    ],
    "audioText": "ドアを開けたとたん、猫が飛び出してきた。",
    "explanation": "「た形＋とたん（に）」：〜したすぐあとに。"
  },
  {
    "id": "N3_GRM_014",
    "level": "N3",
    "category": "grammar",
    "prompt": "{健康|けんこう}の＿＿＿、{毎日|まいにち}{歩|ある}いている。",
    "target": "ために",
    "reading": "ために",
    "meaning": "I walk every day for my health.",
    "tokens": [
      "ために",
      "せいで",
      "おかげで",
      "わりに"
    ],
    "audioText": "健康のために、毎日歩いている。",
    "explanation": "目的は「名詞＋の＋ために」。"
  },
  {
    "id": "N3_GRM_015",
    "level": "N3",
    "category": "grammar",
    "prompt": "{子|こ}どもでも{読|よ}める＿＿＿、やさしい{言葉|ことば}で{書|か}いた。",
    "target": "ように",
    "reading": "ように",
    "meaning": "I wrote it in simple words so that even children can read it.",
    "tokens": [
      "ように",
      "ために",
      "くせに",
      "せいで"
    ],
    "audioText": "子どもでも読めるように、やさしい言葉で書いた。",
    "explanation": "可能形・無意志の目的は「〜ように」。"
  },
  {
    "id": "N3_GRM_016",
    "level": "N3",
    "category": "grammar",
    "prompt": "{今日|きょう}は{忙|いそが}しくて、{昼|ひる}ご{飯|はん}を{食|た}べる＿＿＿もなかった。",
    "target": "暇",
    "reading": "ひま",
    "meaning": "I was so busy today I didn't even have time to eat lunch.",
    "tokens": [
      "暇",
      "はず",
      "わけ",
      "もの"
    ],
    "audioText": "今日は忙しくて、昼ご飯を食べる暇もなかった。",
    "explanation": "「〜暇もない」：〜する時間もない。"
  },
  {
    "id": "N3_GRM_017",
    "level": "N3",
    "category": "grammar",
    "prompt": "{彼|かれ}は{三年|さんねん}も{日本|にほん}に{住|す}んでいたのだから、{日本語|にほんご}が{話|はな}せる＿＿＿だ。",
    "target": "はず",
    "reading": "はず",
    "meaning": "He lived in Japan for three years, so he should be able to speak Japanese.",
    "tokens": [
      "はず",
      "べき",
      "ため",
      "まま"
    ],
    "audioText": "彼は三年も日本に住んでいたのだから、日本語が話せるはずだ。",
    "explanation": "根拠があって当然そうだと思うのは「〜はずだ」。"
  },
  {
    "id": "N3_GRM_018",
    "level": "N3",
    "category": "grammar",
    "prompt": "{学生|がくせい}はもっと{勉強|べんきょう}する＿＿＿だ。",
    "target": "べき",
    "reading": "べき",
    "meaning": "Students should study more.",
    "tokens": [
      "べき",
      "まま",
      "ため",
      "ところ"
    ],
    "audioText": "学生はもっと勉強するべきだ。",
    "explanation": "「〜べきだ」：〜するのが当然だ・〜したほうがいい。"
  },
  {
    "id": "N3_GRM_019",
    "level": "N3",
    "category": "grammar",
    "prompt": "{電気|でんき}をつけた＿＿＿{寝|ね}てしまった。",
    "target": "まま",
    "reading": "まま",
    "meaning": "I fell asleep with the light on.",
    "tokens": [
      "まま",
      "ながら",
      "うちに",
      "とおり"
    ],
    "audioText": "電気をつけたまま寝てしまった。",
    "explanation": "「た形＋まま」：その状態を変えずに。"
  },
  {
    "id": "N3_GRM_020",
    "level": "N3",
    "category": "grammar",
    "prompt": "このアニメは{子|こ}どもから{大人|おとな}＿＿＿{人気|にんき}がある。",
    "target": "まで",
    "reading": "まで",
    "meaning": "This anime is popular with everyone from children to adults.",
    "tokens": [
      "まで",
      "より",
      "ほど",
      "しか"
    ],
    "audioText": "このアニメは子どもから大人まで人気がある。",
    "explanation": "「AからBまで」で範囲を表します。"
  },
  {
    "id": "N3_GRM_021",
    "level": "N3",
    "category": "grammar",
    "prompt": "{日本語|にほんご}は{勉強|べんきょう}すればする＿＿＿{難|むずか}しくなる。",
    "target": "ほど",
    "reading": "ほど",
    "meaning": "The more I study Japanese, the harder it gets.",
    "tokens": [
      "ほど",
      "まで",
      "ばかり",
      "だけ"
    ],
    "audioText": "日本語は勉強すればするほど難しくなる。",
    "explanation": "「〜ば〜ほど」：〜するにつれて、ますます。"
  },
  {
    "id": "N3_GRM_022",
    "level": "N3",
    "category": "grammar",
    "prompt": "{彼|かれ}は{肉|にく}＿＿＿{食|た}べていて、{野菜|やさい}を{食|た}べない。",
    "target": "ばかり",
    "reading": "ばかり",
    "meaning": "He eats nothing but meat and doesn't eat vegetables.",
    "tokens": [
      "ばかり",
      "しか",
      "ほど",
      "より"
    ],
    "audioText": "彼は肉ばかり食べていて、野菜を食べない。",
    "explanation": "「〜ばかり」：〜だけをくり返す（批判的なニュアンス）。"
  },
  {
    "id": "N3_GRM_023",
    "level": "N3",
    "category": "grammar",
    "prompt": "{忙|いそが}しくて、{寝|ね}る{時間|じかん}＿＿＿ない。",
    "target": "さえ",
    "reading": "さえ",
    "meaning": "I'm so busy I don't even have time to sleep.",
    "tokens": [
      "さえ",
      "ばかり",
      "ほど",
      "なら"
    ],
    "audioText": "忙しくて、寝る時間さえない。",
    "explanation": "「〜さえ〜ない」：〜も（極端な例をあげて）。"
  },
  {
    "id": "N3_GRM_024",
    "level": "N3",
    "category": "grammar",
    "prompt": "{雨|あめ}＿＿＿{降|ふ}らなければ、{明日|あした}はハイキングに{行|い}ける。",
    "target": "さえ",
    "reading": "さえ",
    "meaning": "As long as it doesn't rain, we can go hiking tomorrow.",
    "tokens": [
      "さえ",
      "ばかり",
      "こそ",
      "まで"
    ],
    "audioText": "雨さえ降らなければ、明日はハイキングに行ける。",
    "explanation": "「〜さえ〜ば」：その条件だけ満たせば十分。"
  },
  {
    "id": "N3_GRM_025",
    "level": "N3",
    "category": "grammar",
    "prompt": "{今年|ことし}＿＿＿、{日本語能力試験|にほんごのうりょくしけん}に{合格|ごうかく}したい。",
    "target": "こそ",
    "reading": "こそ",
    "meaning": "This year for sure, I want to pass the JLPT.",
    "tokens": [
      "こそ",
      "さえ",
      "ばかり",
      "ほど"
    ],
    "audioText": "今年こそ、日本語能力試験に合格したい。",
    "explanation": "「〜こそ」：ほかでもなく、それを強調。"
  },
  {
    "id": "N3_GRM_026",
    "level": "N3",
    "category": "grammar",
    "prompt": "{彼|かれ}が{来|く}る＿＿＿どうか、まだわからない。",
    "target": "か",
    "reading": "か",
    "meaning": "I don't know yet whether he will come.",
    "tokens": [
      "か",
      "と",
      "の",
      "が"
    ],
    "audioText": "彼が来るかどうか、まだわからない。",
    "explanation": "「〜かどうか」：〜か、そうでないか。"
  },
  {
    "id": "N3_GRM_027",
    "level": "N3",
    "category": "grammar",
    "prompt": "{日本|にほん}の{習慣|しゅうかん}＿＿＿{調|しら}べています。",
    "target": "について",
    "reading": "について",
    "meaning": "I'm researching Japanese customs.",
    "tokens": [
      "について",
      "によって",
      "にとって",
      "として"
    ],
    "audioText": "日本の習慣について調べています。",
    "explanation": "話題・対象は「〜について」。"
  },
  {
    "id": "N3_GRM_028",
    "level": "N3",
    "category": "grammar",
    "prompt": "{私|わたし}＿＿＿、{家族|かぞく}が{一番|いちばん}{大切|たいせつ}だ。",
    "target": "にとって",
    "reading": "にとって",
    "meaning": "For me, my family is the most important thing.",
    "tokens": [
      "にとって",
      "について",
      "によって",
      "として"
    ],
    "audioText": "私にとって、家族が一番大切だ。",
    "explanation": "「〜にとって」：〜の立場から見ると。"
  },
  {
    "id": "N3_GRM_029",
    "level": "N3",
    "category": "grammar",
    "prompt": "{国|くに}＿＿＿{習慣|しゅうかん}が{違|ちが}う。",
    "target": "によって",
    "reading": "によって",
    "meaning": "Customs differ by country.",
    "tokens": [
      "によって",
      "にとって",
      "について",
      "として"
    ],
    "audioText": "国によって習慣が違う。",
    "explanation": "「〜によって」：〜それぞれで（違いを表す）。"
  },
  {
    "id": "N3_GRM_030",
    "level": "N3",
    "category": "grammar",
    "prompt": "{彼|かれ}は{通訳|つうやく}＿＿＿{会議|かいぎ}に{参加|さんか}した。",
    "target": "として",
    "reading": "として",
    "meaning": "He took part in the meeting as an interpreter.",
    "tokens": [
      "として",
      "にとって",
      "について",
      "によって"
    ],
    "audioText": "彼は通訳として会議に参加した。",
    "explanation": "「〜として」：〜の立場・資格で。"
  },
  {
    "id": "N3_GRM_031",
    "level": "N3",
    "category": "grammar",
    "prompt": "{旅行|りょこう}に{行|い}く＿＿＿、{京都|きょうと}がいいと{思|おも}う。",
    "target": "なら",
    "reading": "なら",
    "meaning": "If you're going on a trip, I think Kyoto is good.",
    "tokens": [
      "なら",
      "ても",
      "くせに",
      "せいで"
    ],
    "audioText": "旅行に行くなら、京都がいいと思う。",
    "explanation": "相手の話を受けてすすめるときは「〜なら」。"
  },
  {
    "id": "N3_GRM_032",
    "level": "N3",
    "category": "grammar",
    "prompt": "{何度|なんど}{電話|でんわ}し＿＿＿、{彼|かれ}は{出|で}なかった。",
    "target": "ても",
    "reading": "ても",
    "meaning": "No matter how many times I called, he didn't answer.",
    "tokens": [
      "ても",
      "たら",
      "ながら",
      "ために"
    ],
    "audioText": "何度電話しても、彼は出なかった。",
    "explanation": "「何度〜ても」：くり返しても結果は変わらない。"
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
  },
  {
    "id": "N2_VOC_002",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{新製品|しんせいひん}の{開発|かいはつ}には{多額|たがく}の{費用|ひよう}を＿＿＿。",
    "target": "要する",
    "reading": "ようする",
    "meaning": "Developing a new product requires a large amount of money.",
    "tokens": [
      "要する",
      "及ぼす",
      "催す",
      "営む"
    ],
    "audioText": "新製品の開発には多額の費用を要する。",
    "explanation": "「〜を要する」：〜が必要だ（かたい表現）。"
  },
  {
    "id": "N2_VOC_003",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼|かれ}の{発言|はつげん}が{誤解|ごかい}を＿＿＿。",
    "target": "招いた",
    "reading": "まねいた",
    "meaning": "His remark led to a misunderstanding.",
    "tokens": [
      "招いた",
      "誘った",
      "迎えた",
      "訪ねた"
    ],
    "audioText": "彼の発言が誤解を招いた。",
    "explanation": "「誤解を招く」：よくない結果を引き起こす。"
  },
  {
    "id": "N2_VOC_004",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{事故|じこ}の{原因|げんいん}を{徹底的|てっていてき}に＿＿＿する。",
    "target": "究明",
    "reading": "きゅうめい",
    "meaning": "Thoroughly investigate the cause of the accident.",
    "tokens": [
      "究明",
      "声明",
      "照明",
      "文明"
    ],
    "audioText": "事故の原因を徹底的に究明する。",
    "explanation": "真相や原因を明らかにすることは「究明」。"
  },
  {
    "id": "N2_VOC_005",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{環境|かんきょう}{問題|もんだい}に{対|たい}する{関心|かんしん}が＿＿＿いる。",
    "target": "高まって",
    "reading": "たかまって",
    "meaning": "Interest in environmental issues is rising.",
    "tokens": [
      "高まって",
      "高めて",
      "深めて",
      "強めて"
    ],
    "audioText": "環境問題に対する関心が高まっている。",
    "explanation": "「〜が高まる」は自動詞、「〜を高める」は他動詞。"
  },
  {
    "id": "N2_VOC_006",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼|かれ}は{上司|じょうし}の{指示|しじ}に＿＿＿{行動|こうどう}した。",
    "target": "従って",
    "reading": "したがって",
    "meaning": "He acted in accordance with his boss's instructions.",
    "tokens": [
      "従って",
      "比べて",
      "限って",
      "関して"
    ],
    "audioText": "彼は上司の指示に従って行動した。",
    "explanation": "「〜に従って」：〜のとおりに。"
  },
  {
    "id": "N2_VOC_007",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{予算|よさん}が{足|た}りない{分|ぶん}は、{貯金|ちょきん}で＿＿＿。",
    "target": "補う",
    "reading": "おぎなう",
    "meaning": "I'll make up for the budget shortfall with my savings.",
    "tokens": [
      "補う",
      "償う",
      "養う",
      "奪う"
    ],
    "audioText": "予算が足りない分は、貯金で補う。",
    "explanation": "足りない部分を満たすことは「補う」。"
  },
  {
    "id": "N2_VOC_008",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼女|かのじょ}は{細|こま}かいことに＿＿＿{性格|せいかく}だ。",
    "target": "こだわる",
    "reading": "こだわる",
    "meaning": "She is particular about small details.",
    "tokens": [
      "こだわる",
      "ことわる",
      "くわわる",
      "たずさわる"
    ],
    "audioText": "彼女は細かいことにこだわる性格だ。",
    "explanation": "「〜にこだわる」：〜を気にして妥協しない。"
  },
  {
    "id": "N2_VOC_009",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{両国|りょうこく}の{関係|かんけい}は{急速|きゅうそく}に＿＿＿した。",
    "target": "悪化",
    "reading": "あっか",
    "meaning": "Relations between the two countries rapidly worsened.",
    "tokens": [
      "悪化",
      "悪用",
      "悪口",
      "最悪"
    ],
    "audioText": "両国の関係は急速に悪化した。",
    "explanation": "状態が悪くなることは「悪化」。"
  },
  {
    "id": "N2_VOC_010",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{会議|かいぎ}で{新|あたら}しい{方針|ほうしん}が＿＿＿された。",
    "target": "決定",
    "reading": "けってい",
    "meaning": "A new policy was decided at the meeting.",
    "tokens": [
      "決定",
      "決心",
      "決意",
      "決勝"
    ],
    "audioText": "会議で新しい方針が決定された。",
    "explanation": "組織の方針などを決めることは「決定」。「決心・決意」は個人の気持ち。"
  },
  {
    "id": "N2_VOC_011",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼|かれ}の{作品|さくひん}は{高|たか}く＿＿＿されている。",
    "target": "評価",
    "reading": "ひょうか",
    "meaning": "His work is highly regarded.",
    "tokens": [
      "評価",
      "評判",
      "価格",
      "価値"
    ],
    "audioText": "彼の作品は高く評価されている。",
    "explanation": "「高く評価される」：価値を認められる。"
  },
  {
    "id": "N2_VOC_012",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{災害|さいがい}に＿＿＿、{水|みず}や{食料|しょくりょう}を{備蓄|びちく}しておく。",
    "target": "備えて",
    "reading": "そなえて",
    "meaning": "Stockpile water and food in preparation for disasters.",
    "tokens": [
      "備えて",
      "構えて",
      "支えて",
      "抱えて"
    ],
    "audioText": "災害に備えて、水や食料を備蓄しておく。",
    "explanation": "「〜に備える」：〜に対して準備する。"
  },
  {
    "id": "N2_VOC_013",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{政府|せいふ}は{経済|けいざい}を＿＿＿させるための{政策|せいさく}を{発表|はっぴょう}した。",
    "target": "回復",
    "reading": "かいふく",
    "meaning": "The government announced policies to revive the economy.",
    "tokens": [
      "回復",
      "往復",
      "反復",
      "克服"
    ],
    "audioText": "政府は経済を回復させるための政策を発表した。",
    "explanation": "もとのよい状態にもどることは「回復」。"
  },
  {
    "id": "N2_VOC_014",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼|かれ}は{自分|じぶん}の{失敗|しっぱい}を{素直|すなお}に＿＿＿。",
    "target": "認めた",
    "reading": "みとめた",
    "meaning": "He honestly admitted his mistake.",
    "tokens": [
      "認めた",
      "求めた",
      "努めた",
      "勧めた"
    ],
    "audioText": "彼は自分の失敗を素直に認めた。",
    "explanation": "事実を受け入れることは「認める」。"
  },
  {
    "id": "N2_VOC_015",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{長年|ながねん}の{努力|どりょく}が＿＿＿、ついに{夢|ゆめ}がかなった。",
    "target": "実って",
    "reading": "みのって",
    "meaning": "My years of effort paid off, and my dream finally came true.",
    "tokens": [
      "実って",
      "実らせて",
      "稼いで",
      "茂って"
    ],
    "audioText": "長年の努力が実って、ついに夢がかなった。",
    "explanation": "「努力が実る」：よい結果になる。"
  },
  {
    "id": "N2_VOC_016",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼|かれ}の{話|はなし}はいつも＿＿＿で、{要点|ようてん}がわからない。",
    "target": "曖昧",
    "reading": "あいまい",
    "meaning": "His talk is always vague, and I can't get the point.",
    "tokens": [
      "曖昧",
      "明確",
      "簡潔",
      "正確"
    ],
    "audioText": "彼の話はいつも曖昧で、要点がわからない。",
    "explanation": "はっきりしないことは「曖昧」。"
  },
  {
    "id": "N2_VOC_017",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "この{地域|ちいき}では{人口|じんこう}の＿＿＿が{進|すす}んでいる。",
    "target": "高齢化",
    "reading": "こうれいか",
    "meaning": "The population is aging in this region.",
    "tokens": [
      "高齢化",
      "合理化",
      "自由化",
      "機械化"
    ],
    "audioText": "この地域では人口の高齢化が進んでいる。",
    "explanation": "お年寄りの割合が増えることは「高齢化」。"
  },
  {
    "id": "N2_VOC_018",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼|かれ}は{責任|せきにん}を{他人|たにん}に＿＿＿。",
    "target": "押し付けた",
    "reading": "おしつけた",
    "meaning": "He pushed the responsibility onto others.",
    "tokens": [
      "押し付けた",
      "押し寄せた",
      "押し切った",
      "押し出した"
    ],
    "audioText": "彼は責任を他人に押し付けた。",
    "explanation": "いやなことを無理に人にさせるのは「押し付ける」。"
  },
  {
    "id": "N2_VOC_019",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{山田|やまだ}さんは{仕事|しごと}が＿＿＿ので、{安心|あんしん}して{任|まか}せられる。",
    "target": "確実な",
    "reading": "かくじつな",
    "meaning": "Ms. Yamada is reliable at work, so we can leave things to her.",
    "tokens": [
      "確実な",
      "確率な",
      "曖昧な",
      "乱暴な"
    ],
    "audioText": "山田さんは仕事が確実なので、安心して任せられる。",
    "explanation": "まちがいがなく信頼できるのは「確実」。"
  },
  {
    "id": "N2_VOC_020",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{突然|とつぜん}の{知|し}らせに、{彼|かれ}は{言葉|ことば}を＿＿＿。",
    "target": "失った",
    "reading": "うしなった",
    "meaning": "He was at a loss for words at the sudden news.",
    "tokens": [
      "失った",
      "落とした",
      "無くした",
      "消した"
    ],
    "audioText": "突然の知らせに、彼は言葉を失った。",
    "explanation": "「言葉を失う」：驚いて何も言えない。"
  },
  {
    "id": "N2_VOC_021",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{事態|じたい}は{予想|よそう}{以上|いじょう}に＿＿＿だ。",
    "target": "深刻",
    "reading": "しんこく",
    "meaning": "The situation is more serious than expected.",
    "tokens": [
      "深刻",
      "深夜",
      "深海",
      "深層"
    ],
    "audioText": "事態は予想以上に深刻だ。",
    "explanation": "状況が重大で心配なことは「深刻」。"
  },
  {
    "id": "N2_VOC_022",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼|かれ}は{規則|きそく}に＿＿＿して{処分|しょぶん}を{受|う}けた。",
    "target": "違反",
    "reading": "いはん",
    "meaning": "He was punished for violating the rules.",
    "tokens": [
      "違反",
      "反抗",
      "相違",
      "反映"
    ],
    "audioText": "彼は規則に違反して処分を受けた。",
    "explanation": "規則を守らないことは「〜に違反する」。"
  },
  {
    "id": "N2_VOC_023",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{会社|かいしゃ}の{業績|ぎょうせき}が＿＿＿に{伸|の}びている。",
    "target": "順調",
    "reading": "じゅんちょう",
    "meaning": "The company's performance is growing steadily.",
    "tokens": [
      "順調",
      "順番",
      "順序",
      "手順"
    ],
    "audioText": "会社の業績が順調に伸びている。",
    "explanation": "問題なく進むようすは「順調」。"
  },
  {
    "id": "N2_VOC_024",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{古|ふる}い{建物|たてもの}を＿＿＿して、カフェにした。",
    "target": "改装",
    "reading": "かいそう",
    "meaning": "They renovated an old building and turned it into a cafe.",
    "tokens": [
      "改装",
      "改正",
      "改札",
      "改定"
    ],
    "audioText": "古い建物を改装して、カフェにした。",
    "explanation": "建物の内装などを新しくすることは「改装」。"
  },
  {
    "id": "N2_VOC_025",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼|かれ}は{周囲|しゅうい}の{反対|はんたい}を＿＿＿、{計画|けいかく}を{実行|じっこう}した。",
    "target": "押し切って",
    "reading": "おしきって",
    "meaning": "He carried out the plan despite opposition from those around him.",
    "tokens": [
      "押し切って",
      "押し付けて",
      "打ち明けて",
      "取り消して"
    ],
    "audioText": "彼は周囲の反対を押し切って、計画を実行した。",
    "explanation": "「反対を押し切る」：反対があっても強く進める。"
  },
  {
    "id": "N2_VOC_026",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{試験|しけん}の{結果|けっか}を{見|み}て、{胸|むね}を＿＿＿。",
    "target": "なで下ろした",
    "reading": "なでおろした",
    "meaning": "Seeing the exam results, I breathed a sigh of relief.",
    "tokens": [
      "なで下ろした",
      "打ち明けた",
      "見下ろした",
      "取り下げた"
    ],
    "audioText": "試験の結果を見て、胸をなで下ろした。",
    "explanation": "「胸をなで下ろす」：ほっと安心する。"
  },
  {
    "id": "N2_VOC_027",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{長時間|ちょうじかん}の{会議|かいぎ}で、みんな＿＿＿していた。",
    "target": "うんざり",
    "reading": "うんざり",
    "meaning": "Everyone was fed up with the long meeting.",
    "tokens": [
      "うんざり",
      "うっとり",
      "あっさり",
      "こっそり"
    ],
    "audioText": "長時間の会議で、みんなうんざりしていた。",
    "explanation": "長く続いていやになるようすは「うんざり」。"
  },
  {
    "id": "N2_VOC_028",
    "level": "N2",
    "category": "vocabulary",
    "prompt": "{彼女|かのじょ}は{美|うつく}しい{景色|けしき}に＿＿＿した。",
    "target": "うっとり",
    "reading": "うっとり",
    "meaning": "She was entranced by the beautiful scenery.",
    "tokens": [
      "うっとり",
      "こっそり",
      "あっさり",
      "ぎっしり"
    ],
    "audioText": "彼女は美しい景色にうっとりした。",
    "explanation": "美しさに心をうばわれるようすは「うっとり」。"
  },
  {
    "id": "N2_GRM_003",
    "level": "N2",
    "category": "grammar",
    "prompt": "{彼|かれ}の{実力|じつりょく}＿＿＿、{合格|ごうかく}は{間違|まちが}いないだろう。",
    "target": "からすれば",
    "reading": "からすれば",
    "meaning": "Judging from his ability, he will surely pass.",
    "tokens": [
      "からすれば",
      "にしては",
      "にもかかわらず",
      "をよそに"
    ],
    "audioText": "彼の実力からすれば、合格は間違いないだろう。",
    "explanation": "「〜からすれば」：〜から判断すると。"
  },
  {
    "id": "N2_GRM_004",
    "level": "N2",
    "category": "grammar",
    "prompt": "{初|はじ}めて＿＿＿、{上手|じょうず}にできましたね。",
    "target": "にしては",
    "reading": "にしては",
    "meaning": "You did well for your first time.",
    "tokens": [
      "にしては",
      "にとっては",
      "に限って",
      "に際して"
    ],
    "audioText": "初めてにしては、上手にできましたね。",
    "explanation": "「〜にしては」：〜から予想されることと違って。"
  },
  {
    "id": "N2_GRM_005",
    "level": "N2",
    "category": "grammar",
    "prompt": "{雨|あめ}が{降|ふ}らない＿＿＿、{試合|しあい}は{予定|よてい}{通|どお}り{行|おこな}う。",
    "target": "かぎり",
    "reading": "かぎり",
    "meaning": "As long as it doesn't rain, the match will be held as planned.",
    "tokens": [
      "かぎり",
      "ばかりに",
      "ものの",
      "あげく"
    ],
    "audioText": "雨が降らないかぎり、試合は予定通り行う。",
    "explanation": "「〜ないかぎり」：〜しない限りは（条件）。"
  },
  {
    "id": "N2_GRM_006",
    "level": "N2",
    "category": "grammar",
    "prompt": "{散々|さんざん}{迷|まよ}った＿＿＿、{結局|けっきょく}{何|なに}も{買|か}わなかった。",
    "target": "あげく",
    "reading": "あげく",
    "meaning": "After much hesitation, I ended up buying nothing.",
    "tokens": [
      "あげく",
      "かぎり",
      "ものの",
      "からには"
    ],
    "audioText": "散々迷ったあげく、結局何も買わなかった。",
    "explanation": "「〜たあげく」：いろいろした結果、残念なことに。"
  },
  {
    "id": "N2_GRM_007",
    "level": "N2",
    "category": "grammar",
    "prompt": "{引|ひ}き{受|う}けた＿＿＿、{最後|さいご}まで{責任|せきにん}を{持|も}つべきだ。",
    "target": "からには",
    "reading": "からには",
    "meaning": "Now that you've taken it on, you should see it through.",
    "tokens": [
      "からには",
      "ものの",
      "あげく",
      "ばかりに"
    ],
    "audioText": "引き受けたからには、最後まで責任を持つべきだ。",
    "explanation": "「〜からには」：〜のだから当然。"
  },
  {
    "id": "N2_GRM_008",
    "level": "N2",
    "category": "grammar",
    "prompt": "{大学|だいがく}を{卒業|そつぎょう}した＿＿＿、まだ{仕事|しごと}が{見|み}つからない。",
    "target": "ものの",
    "reading": "ものの",
    "meaning": "Although I graduated from university, I still haven't found a job.",
    "tokens": [
      "ものの",
      "からには",
      "あげく",
      "かぎり"
    ],
    "audioText": "大学を卒業したものの、まだ仕事が見つからない。",
    "explanation": "「〜ものの」：〜けれども（期待どおりにならない）。"
  },
  {
    "id": "N2_GRM_009",
    "level": "N2",
    "category": "grammar",
    "prompt": "{一言|ひとこと}{余計|よけい}なことを{言|い}った＿＿＿、{彼女|かのじょ}を{怒|おこ}らせてしまった。",
    "target": "ばかりに",
    "reading": "ばかりに",
    "meaning": "Just because I said one unnecessary thing, I made her angry.",
    "tokens": [
      "ばかりに",
      "からには",
      "かぎり",
      "ものの"
    ],
    "audioText": "一言余計なことを言ったばかりに、彼女を怒らせてしまった。",
    "explanation": "「〜ばかりに」：それだけが原因で悪い結果に。"
  },
  {
    "id": "N2_GRM_010",
    "level": "N2",
    "category": "grammar",
    "prompt": "{社長|しゃちょう}の{許可|きょか}＿＿＿、この{部屋|へや}には{入|はい}れない。",
    "target": "なしには",
    "reading": "なしには",
    "meaning": "You can't enter this room without the president's permission.",
    "tokens": [
      "なしには",
      "をはじめ",
      "にこたえて",
      "に沿って"
    ],
    "audioText": "社長の許可なしには、この部屋には入れない。",
    "explanation": "「〜なしには〜ない」：〜がなければ〜できない。"
  },
  {
    "id": "N2_GRM_011",
    "level": "N2",
    "category": "grammar",
    "prompt": "{東京|とうきょう}＿＿＿、{全国|ぜんこく}の{都市|とし}で{大会|たいかい}が{開|ひら}かれた。",
    "target": "をはじめ",
    "reading": "をはじめ",
    "meaning": "Tournaments were held in cities across the country, starting with Tokyo.",
    "tokens": [
      "をはじめ",
      "をめぐって",
      "をもとに",
      "を問わず"
    ],
    "audioText": "東京をはじめ、全国の都市で大会が開かれた。",
    "explanation": "「〜をはじめ」：〜を代表例として。"
  },
  {
    "id": "N2_GRM_012",
    "level": "N2",
    "category": "grammar",
    "prompt": "{新|あたら}しい{空港|くうこう}の{建設|けんせつ}＿＿＿、{住民|じゅうみん}の{意見|いけん}が{分|わ}かれている。",
    "target": "をめぐって",
    "reading": "をめぐって",
    "meaning": "Residents' opinions are divided over the construction of the new airport.",
    "tokens": [
      "をめぐって",
      "をはじめ",
      "をもとに",
      "を通じて"
    ],
    "audioText": "新しい空港の建設をめぐって、住民の意見が分かれている。",
    "explanation": "「〜をめぐって」：〜について（議論・対立）。"
  },
  {
    "id": "N2_GRM_013",
    "level": "N2",
    "category": "grammar",
    "prompt": "{実際|じっさい}にあった{話|はなし}＿＿＿、この{映画|えいが}は{作|つく}られた。",
    "target": "をもとに",
    "reading": "をもとに",
    "meaning": "This film was made based on a true story.",
    "tokens": [
      "をもとに",
      "をめぐって",
      "を問わず",
      "をこめて"
    ],
    "audioText": "実際にあった話をもとに、この映画は作られた。",
    "explanation": "「〜をもとに」：〜を材料・基礎にして。"
  },
  {
    "id": "N2_GRM_014",
    "level": "N2",
    "category": "grammar",
    "prompt": "この{仕事|しごと}は{年齢|ねんれい}や{経験|けいけん}＿＿＿、だれでも{応募|おうぼ}できる。",
    "target": "を問わず",
    "reading": "をとわず",
    "meaning": "Anyone can apply for this job regardless of age or experience.",
    "tokens": [
      "を問わず",
      "をもとに",
      "をこめて",
      "をめぐって"
    ],
    "audioText": "この仕事は年齢や経験を問わず、だれでも応募できる。",
    "explanation": "「〜を問わず」：〜に関係なく。"
  },
  {
    "id": "N2_GRM_015",
    "level": "N2",
    "category": "grammar",
    "prompt": "{母|はは}への{感謝|かんしゃ}＿＿＿、{手紙|てがみ}を{書|か}いた。",
    "target": "をこめて",
    "reading": "をこめて",
    "meaning": "I wrote a letter full of gratitude to my mother.",
    "tokens": [
      "をこめて",
      "を問わず",
      "をもとに",
      "をはじめ"
    ],
    "audioText": "母への感謝をこめて、手紙を書いた。",
    "explanation": "「〜をこめて」：気持ちを入れて。"
  },
  {
    "id": "N2_GRM_016",
    "level": "N2",
    "category": "grammar",
    "prompt": "{彼|かれ}の{話|はなし}は{聞|き}けば{聞|き}く＿＿＿{面白|おもしろ}い。",
    "target": "ほど",
    "reading": "ほど",
    "meaning": "The more I listen to his stories, the more interesting they are.",
    "tokens": [
      "ほど",
      "まで",
      "だけ",
      "より"
    ],
    "audioText": "彼の話は聞けば聞くほど面白い。",
    "explanation": "「〜ば〜ほど」：〜するにつれてますます。"
  },
  {
    "id": "N2_GRM_017",
    "level": "N2",
    "category": "grammar",
    "prompt": "この{本|ほん}は{専門家|せんもんか}＿＿＿、{一般|いっぱん}の{人|ひと}にも{読|よ}まれている。",
    "target": "はもとより",
    "reading": "はもとより",
    "meaning": "This book is read not only by experts but also by the general public.",
    "tokens": [
      "はもとより",
      "にしては",
      "に反して",
      "に先立ち"
    ],
    "audioText": "この本は専門家はもとより、一般の人にも読まれている。",
    "explanation": "「〜はもとより」：〜はもちろん。"
  },
  {
    "id": "N2_GRM_018",
    "level": "N2",
    "category": "grammar",
    "prompt": "{予想|よそう}＿＿＿、{試合|しあい}は{負|ま}けてしまった。",
    "target": "に反して",
    "reading": "にはんして",
    "meaning": "Contrary to expectations, we lost the match.",
    "tokens": [
      "に反して",
      "に沿って",
      "に基づいて",
      "に応じて"
    ],
    "audioText": "予想に反して、試合は負けてしまった。",
    "explanation": "「〜に反して」：〜とは反対に。"
  },
  {
    "id": "N2_GRM_019",
    "level": "N2",
    "category": "grammar",
    "prompt": "{会議|かいぎ}に＿＿＿、{資料|しりょう}を{配布|はいふ}します。",
    "target": "先立ち",
    "reading": "さきだち",
    "meaning": "Prior to the meeting, we will distribute the materials.",
    "tokens": [
      "先立ち",
      "反して",
      "比べて",
      "限って"
    ],
    "audioText": "会議に先立ち、資料を配布します。",
    "explanation": "「〜に先立ち」：〜の前に（準備として）。"
  },
  {
    "id": "N2_GRM_020",
    "level": "N2",
    "category": "grammar",
    "prompt": "{収入|しゅうにゅう}に＿＿＿{税金|ぜいきん}が{決|き}まる。",
    "target": "応じて",
    "reading": "おうじて",
    "meaning": "Taxes are determined according to income.",
    "tokens": [
      "応じて",
      "反して",
      "先立って",
      "比べて"
    ],
    "audioText": "収入に応じて税金が決まる。",
    "explanation": "「〜に応じて」：〜に合わせて変わる。"
  },
  {
    "id": "N2_GRM_021",
    "level": "N2",
    "category": "grammar",
    "prompt": "{彼|かれ}は{忙|いそが}しい＿＿＿、{毎日|まいにち}ジムに{通|かよ}っている。",
    "target": "にもかかわらず",
    "reading": "にもかかわらず",
    "meaning": "Despite being busy, he goes to the gym every day.",
    "tokens": [
      "にもかかわらず",
      "からには",
      "あげく",
      "とたん"
    ],
    "audioText": "彼は忙しいにもかかわらず、毎日ジムに通っている。",
    "explanation": "「〜にもかかわらず」：〜のに。"
  },
  {
    "id": "N2_GRM_022",
    "level": "N2",
    "category": "grammar",
    "prompt": "{隣|となり}の{部屋|へや}がうるさくて、{勉強|べんきょう}＿＿＿。",
    "target": "どころではない",
    "reading": "どころではない",
    "meaning": "The next room is so noisy that studying is out of the question.",
    "tokens": [
      "どころではない",
      "ばかりではない",
      "ほかない",
      "にすぎない"
    ],
    "audioText": "隣の部屋がうるさくて、勉強どころではない。",
    "explanation": "「〜どころではない」：〜できる状況ではない。"
  },
  {
    "id": "N2_GRM_023",
    "level": "N2",
    "category": "grammar",
    "prompt": "{彼|かれ}は{謝|あやま}る＿＿＿、{逆|ぎゃく}に{怒|おこ}り{出|だ}した。",
    "target": "どころか",
    "reading": "どころか",
    "meaning": "Far from apologizing, he got angry instead.",
    "tokens": [
      "どころか",
      "ばかりか",
      "ものの",
      "あげく"
    ],
    "audioText": "彼は謝るどころか、逆に怒り出した。",
    "explanation": "「〜どころか」：〜とは正反対に。"
  },
  {
    "id": "N2_GRM_024",
    "level": "N2",
    "category": "grammar",
    "prompt": "{電車|でんしゃ}が{止|と}まってしまったので、{歩|ある}いて{帰|かえ}る＿＿＿。",
    "target": "しかない",
    "reading": "しかない",
    "meaning": "The trains stopped, so I have no choice but to walk home.",
    "tokens": [
      "しかない",
      "わけがない",
      "にすぎない",
      "どころではない"
    ],
    "audioText": "電車が止まってしまったので、歩いて帰るしかない。",
    "explanation": "「〜しかない」：ほかに方法がない。"
  },
  {
    "id": "N2_GRM_025",
    "level": "N2",
    "category": "grammar",
    "prompt": "{彼|かれ}が{犯人|はんにん}である＿＿＿。{証拠|しょうこ}が{全|まった}くない。",
    "target": "はずがない",
    "reading": "はずがない",
    "meaning": "There's no way he's the culprit. There's no evidence at all.",
    "tokens": [
      "はずがない",
      "しかない",
      "にすぎない",
      "ほかない"
    ],
    "audioText": "彼が犯人であるはずがない。証拠が全くない。",
    "explanation": "「〜はずがない」：〜という可能性はない。"
  },
  {
    "id": "N2_GRM_026",
    "level": "N2",
    "category": "grammar",
    "prompt": "それは{単|たん}なるうわさ＿＿＿。",
    "target": "にすぎない",
    "reading": "にすぎない",
    "meaning": "That's nothing more than a rumor.",
    "tokens": [
      "にすぎない",
      "どころではない",
      "ことはない",
      "わけにはいかない"
    ],
    "audioText": "それは単なるうわさにすぎない。",
    "explanation": "「〜にすぎない」：ただ〜だけだ。"
  },
  {
    "id": "N2_GRM_027",
    "level": "N2",
    "category": "grammar",
    "prompt": "{成功|せいこう}したのは、{皆|みな}さんの{協力|きょうりょく}があったから＿＿＿。",
    "target": "にほかならない",
    "reading": "にほかならない",
    "meaning": "Our success is due to nothing other than everyone's cooperation.",
    "tokens": [
      "にほかならない",
      "どころではない",
      "しかない",
      "わけにはいかない"
    ],
    "audioText": "成功したのは、皆さんの協力があったからにほかならない。",
    "explanation": "「〜にほかならない」：まさに〜だ。"
  },
  {
    "id": "N2_GRM_028",
    "level": "N2",
    "category": "grammar",
    "prompt": "{一度|いちど}{約束|やくそく}した{以上|いじょう}、{守|まも}らない＿＿＿。",
    "target": "わけにはいかない",
    "reading": "わけにはいかない",
    "meaning": "Once I've promised, I can't break it.",
    "tokens": [
      "わけにはいかない",
      "にすぎない",
      "どころではない",
      "ばかりだ"
    ],
    "audioText": "一度約束した以上、守らないわけにはいかない。",
    "explanation": "「〜ないわけにはいかない」：〜しなければならない。"
  },
  {
    "id": "N2_GRM_029",
    "level": "N2",
    "category": "grammar",
    "prompt": "{明日|あした}は{休日|きゅうじつ}だから、{早|はや}く{起|お}きる＿＿＿。",
    "target": "ことはない",
    "reading": "ことはない",
    "meaning": "Tomorrow is a holiday, so there's no need to get up early.",
    "tokens": [
      "ことはない",
      "ほかない",
      "にすぎない",
      "どころか"
    ],
    "audioText": "明日は休日だから、早く起きることはない。",
    "explanation": "「〜ことはない」：〜する必要はない。"
  },
  {
    "id": "N2_GRM_030",
    "level": "N2",
    "category": "grammar",
    "prompt": "{物価|ぶっか}は{上|あ}がる＿＿＿だ。",
    "target": "一方",
    "reading": "いっぽう",
    "meaning": "Prices just keep rising.",
    "tokens": [
      "一方",
      "反面",
      "以上",
      "上で"
    ],
    "audioText": "物価は上がる一方だ。",
    "explanation": "「〜一方だ」：ある方向にどんどん進む。"
  },
  {
    "id": "N2_GRM_031",
    "level": "N2",
    "category": "grammar",
    "prompt": "この{薬|くすり}はよく{効|き}く＿＿＿、{副作用|ふくさよう}もある。",
    "target": "反面",
    "reading": "はんめん",
    "meaning": "This medicine works well, but on the other hand it has side effects.",
    "tokens": [
      "反面",
      "以上",
      "上は",
      "末に"
    ],
    "audioText": "この薬はよく効く反面、副作用もある。",
    "explanation": "「〜反面」：一方では〜だが、別の面では。"
  },
  {
    "id": "N2_GRM_032",
    "level": "N2",
    "category": "grammar",
    "prompt": "よく{考|かんが}えた＿＿＿、{留学|りゅうがく}することに{決|き}めた。",
    "target": "末に",
    "reading": "すえに",
    "meaning": "After careful thought, I decided to study abroad.",
    "tokens": [
      "末に",
      "反面",
      "一方",
      "以上"
    ],
    "audioText": "よく考えた末に、留学することに決めた。",
    "explanation": "「〜た末に」：いろいろ〜した結果、最後に。"
  }
];
