/**
 * i18n.js — 画面の多言語化（JLS と同じ7言語: ja / en / vi / ms / id / es / th）
 * 言語の決め方: ?lang= → 前回選んだ言語 → JLS のチケットの言語 → ブラウザの言語 → en（学習者の既定）
 * 日本語の問題文・選択肢は翻訳しない。意味と解説だけを data/questions_i18n.js から表示する。
 */
(function (root) {
  'use strict';

  const LOCALE_KEY = 'jp_locale';
  const FALLBACK = 'en';
  /** JLS の LANGUAGE_OPTIONS と同じ順 */
  const LANGUAGES = [
    { code: 'ja', flag: '🇯🇵', name: '日本語' },
    { code: 'en', flag: '🇬🇧', name: 'English' },
    { code: 'vi', flag: '🇻🇳', name: 'Tiếng Việt' },
    { code: 'ms', flag: '🇲🇾', name: 'Bahasa Melayu' },
    { code: 'id', flag: '🇮🇩', name: 'Bahasa Indonesia' },
    { code: 'es', flag: '🇪🇸', name: 'Español' },
    { code: 'th', flag: '🇹🇭', name: 'ภาษาไทย' },
  ];
  const CODES = LANGUAGES.map((l) => l.code);

  // 値の並び: [ja, en, vi, ms, id, es, th]
  const S = {
    // ---- 共通 ----
    'lang.aria': ['表示言語', 'Language', 'Ngôn ngữ', 'Bahasa', 'Bahasa', 'Idioma', 'ภาษา'],
    'bgm.mute': ['BGMをミュート', 'Mute music', 'Tắt nhạc nền', 'Senyapkan muzik', 'Matikan musik', 'Silenciar música', 'ปิดเพลง'],
    'bgm.play': ['BGMを再生', 'Play music', 'Bật nhạc nền', 'Mainkan muzik', 'Putar musik', 'Reproducir música', 'เปิดเพลง'],
    'streak.aria': ['連続学習日数', 'Day streak', 'Chuỗi ngày học', 'Hari berturut-turut', 'Hari beruntun', 'Racha de días', 'จำนวนวันต่อเนื่อง'],
    'mascot.name': ['しばお', 'Shibo', 'Shibo', 'Shibo', 'Shibo', 'Shibo', 'ชิโบะ'],

    // ---- しばお（画像の代替テキスト） ----
    'mascot.hello': ['手をあげて挨拶するしばお', 'Shibo waving hello', 'Shibo vẫy tay chào', 'Shibo melambai tangan', 'Shibo melambaikan tangan', 'Shibo saludando con la mano', 'ชิโบะโบกมือทักทาย'],
    'mascot.correct': ['飛び跳ねて喜ぶしばお', 'Shibo jumping for joy', 'Shibo nhảy cẫng vui mừng', 'Shibo melompat gembira', 'Shibo melompat gembira', 'Shibo saltando de alegría', 'ชิโบะกระโดดดีใจ'],
    'mascot.thinking': ['教科書を持って考えるしばお', 'Shibo thinking with a textbook', 'Shibo cầm sách suy nghĩ', 'Shibo berfikir sambil memegang buku', 'Shibo berpikir sambil memegang buku', 'Shibo pensando con un libro', 'ชิโบะถือหนังสือกำลังคิด'],
    'mascot.dontmind': ['頭をかいて励ますしばお', 'Shibo scratching his head, cheering you on', 'Shibo gãi đầu động viên', 'Shibo menggaru kepala sambil memberi semangat', 'Shibo menggaruk kepala sambil menyemangati', 'Shibo rascándose la cabeza y animándote', 'ชิโบะเกาหัวให้กำลังใจ'],
    'mascot.keepitup': ['炎を背負ってガッツポーズするしばお', 'Shibo pumping his fist in front of a flame', 'Shibo giơ nắm tay trước ngọn lửa', 'Shibo menggenggam penumbuk di hadapan api', 'Shibo mengepalkan tangan di depan api', 'Shibo con el puño en alto ante una llama', 'ชิโบะชูกำปั้นหน้าเปลวไฟ'],
    'mascot.congrats': ['トロフィーを掲げて喜ぶしばお', 'Shibo holding up a trophy', 'Shibo giơ cao chiếc cúp', 'Shibo mengangkat trofi', 'Shibo mengangkat trofi', 'Shibo levantando un trofeo', 'ชิโบะชูถ้วยรางวัล'],

    // ---- ホーム ----
    'hero.days': ['日連続', 'day streak', 'ngày liên tiếp', 'hari berturut-turut', 'hari beruntun', 'días seguidos', 'วันต่อเนื่อง'],
    'freeze.aria': ['ストリークフリーズ', 'Streak freezes', 'Đóng băng chuỗi', 'Pembeku rentetan', 'Pembeku runtunan', 'Protectores de racha', 'ตัวแช่แข็งสตรีค'],
    'freeze.label': ['🧊 フリーズ', '🧊 Freezes', '🧊 Đóng băng', '🧊 Pembeku', '🧊 Pembeku', '🧊 Protectores', '🧊 แช่แข็ง'],
    'stat.due': ['復習', 'Reviews', 'Ôn tập', 'Ulang kaji', 'Ulasan', 'Repasos', 'ทบทวน'],
    'stat.new': ['新しい問題', 'New', 'Câu mới', 'Soalan baru', 'Soal baru', 'Nuevas', 'ข้อใหม่'],
    'stat.mastered': ['定着（Box5）', 'Mastered (Box 5)', 'Đã thuộc (Hộp 5)', 'Dikuasai (Kotak 5)', 'Dikuasai (Kotak 5)', 'Dominadas (Caja 5)', 'จำได้แล้ว (กล่อง 5)'],
    'level.label': ['新しく学ぶレベル', 'Level for new questions', 'Cấp độ cho câu mới', 'Tahap soalan baru', 'Level soal baru', 'Nivel de las preguntas nuevas', 'ระดับของข้อใหม่'],
    'level.all': ['すべて', 'All', 'Tất cả', 'Semua', 'Semua', 'Todos', 'ทั้งหมด'],
    'level.allLong': ['すべてのレベル（N5から順に）', 'All levels (from N5 up)', 'Tất cả cấp độ (từ N5)', 'Semua tahap (bermula N5)', 'Semua level (mulai N5)', 'Todos los niveles (desde N5)', 'ทุกระดับ (เริ่มจาก N5)'],
    'level.allShort': ['全レベル', 'all levels', 'mọi cấp độ', 'semua tahap', 'semua level', 'todos los niveles', 'ทุกระดับ'],
    'level.noteDefault': ['復習はすべてのレベルから出題されます', 'Reviews come from every level', 'Câu ôn tập đến từ mọi cấp độ', 'Ulang kaji datang dari semua tahap', 'Ulasan diambil dari semua level', 'Los repasos son de todos los niveles', 'ข้อทบทวนมาจากทุกระดับ'],
    'level.noteNew': ['{label}の新しい問題が出ます。復習はすべてのレベルから出題されます。', 'New questions come from {label}. Reviews come from every level.', 'Câu mới lấy từ {label}. Câu ôn tập đến từ mọi cấp độ.', 'Soalan baru daripada {label}. Ulang kaji datang dari semua tahap.', 'Soal baru diambil dari {label}. Ulasan diambil dari semua level.', 'Las preguntas nuevas son de {label}. Los repasos, de todos los niveles.', 'ข้อใหม่มาจาก {label} ข้อทบทวนมาจากทุกระดับ'],
    'level.noteDone': ['{label}の新しい問題はすべて学習しました。復習はすべてのレベルから出題されます。', "You've studied every new question in {label}. Reviews come from every level.", 'Bạn đã học hết câu mới của {label}. Câu ôn tập đến từ mọi cấp độ.', 'Anda telah mempelajari semua soalan baru {label}. Ulang kaji datang dari semua tahap.', 'Kamu sudah mempelajari semua soal baru {label}. Ulasan diambil dari semua level.', 'Ya estudiaste todas las preguntas nuevas de {label}. Los repasos son de todos los niveles.', 'คุณเรียนข้อใหม่ของ {label} ครบแล้ว ข้อทบทวนมาจากทุกระดับ'],
    'level.listAria': ['レベル別の進み具合', 'Progress by level', 'Tiến độ theo cấp độ', 'Kemajuan mengikut tahap', 'Kemajuan per level', 'Progreso por nivel', 'ความคืบหน้าตามระดับ'],
    'level.barAria': ['{lv} の習熟度', '{lv} mastery', 'Mức thành thạo {lv}', 'Penguasaan {lv}', 'Penguasaan {lv}', 'Dominio de {lv}', 'ความชำนาญ {lv}'],
    'start.start': ['レッスンを始める', 'Start lesson', 'Bắt đầu bài học', 'Mula pelajaran', 'Mulai pelajaran', 'Empezar lección', 'เริ่มบทเรียน'],
    'start.resume': ['続きから再開（残り {n} 問）', 'Resume ({n} left)', 'Học tiếp (còn {n} câu)', 'Sambung ({n} lagi)', 'Lanjutkan (sisa {n})', 'Continuar (quedan {n})', 'เรียนต่อ (เหลือ {n} ข้อ)'],
    'start.practice': ['練習する（{lv}）', 'Practice ({lv})', 'Luyện tập ({lv})', 'Berlatih ({lv})', 'Latihan ({lv})', 'Practicar ({lv})', 'ฝึกซ้อม ({lv})'],
    'home.bubble.keep': ['その調子！今日も続けて {n}日目にしよう！', 'Keep it up! Make today day {n}!', 'Cố lên! Hôm nay hãy là ngày thứ {n}!', 'Teruskan! Jadikan hari ini hari ke-{n}!', 'Terus semangat! Jadikan hari ini hari ke-{n}!', '¡Sigue así! ¡Que hoy sea el día {n}!', 'สู้ต่อไป! วันนี้มาทำให้เป็นวันที่ {n} กัน!'],
    'home.msg.keep': ['ストリークを守ろう 🔥', 'Protect your streak 🔥', 'Giữ vững chuỗi ngày 🔥', 'Jaga rentetan anda 🔥', 'Jaga runtunanmu 🔥', 'Protege tu racha 🔥', 'รักษาสตรีคไว้ 🔥'],
    'home.bubble.done': ['今日のレッスンは達成済み！また明日ね！', "Today's lesson is done! See you tomorrow!", 'Đã xong bài hôm nay! Hẹn gặp lại ngày mai!', 'Pelajaran hari ini selesai! Jumpa esok!', 'Pelajaran hari ini selesai! Sampai besok!', '¡Lección de hoy completada! ¡Hasta mañana!', 'บทเรียนวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้!'],
    'home.msg.done': ['復習が残っていれば練習もできます', 'You can still practice if you like', 'Bạn vẫn có thể luyện tập thêm', 'Anda masih boleh berlatih', 'Kamu masih bisa berlatih', 'Aún puedes practicar si quieres', 'ยังฝึกซ้อมต่อได้นะ'],
    'home.bubble.hello': ['こんにちは！いっしょに日本語をがんばろう！', "Hello! Let's study Japanese together!", 'Xin chào! Cùng học tiếng Nhật nào!', 'Helo! Mari belajar bahasa Jepun bersama!', 'Halo! Ayo belajar bahasa Jepang bersama!', '¡Hola! ¡Estudiemos japonés juntos!', 'สวัสดี! มาเรียนภาษาญี่ปุ่นด้วยกันนะ!'],
    'home.msg.hello': ['今日のレッスンを始めましょう！', "Let's start today's lesson!", 'Hãy bắt đầu bài học hôm nay!', 'Mari mulakan pelajaran hari ini!', 'Ayo mulai pelajaran hari ini!', '¡Empecemos la lección de hoy!', 'มาเริ่มบทเรียนวันนี้กัน!'],
    'data.summary': ['データの保存・読み込み', 'Save / load data', 'Lưu / tải dữ liệu', 'Simpan / muat data', 'Simpan / muat data', 'Guardar / cargar datos', 'บันทึก / โหลดข้อมูล'],
    'data.note': ['学習データはこのブラウザ（LocalStorage）に保存されます。', 'Your progress is saved in this browser (LocalStorage).', 'Tiến độ được lưu trong trình duyệt này (LocalStorage).', 'Kemajuan anda disimpan dalam pelayar ini (LocalStorage).', 'Kemajuanmu disimpan di peramban ini (LocalStorage).', 'Tu progreso se guarda en este navegador (LocalStorage).', 'ความคืบหน้าจะถูกบันทึกในเบราว์เซอร์นี้ (LocalStorage)'],
    'data.export': ['エクスポート', 'Export', 'Xuất', 'Eksport', 'Ekspor', 'Exportar', 'ส่งออก'],
    'data.import': ['インポート', 'Import', 'Nhập', 'Import', 'Impor', 'Importar', 'นำเข้า'],

    // ---- レッスン ----
    'lesson.aria': ['レッスン', 'Lesson', 'Bài học', 'Pelajaran', 'Pelajaran', 'Lección', 'บทเรียน'],
    'quit.aria': ['セーブせずにやめる', 'Quit without saving', 'Thoát không lưu', 'Keluar tanpa simpan', 'Keluar tanpa menyimpan', 'Salir sin guardar', 'ออกโดยไม่บันทึก'],
    'quit.confirm': [
      'セーブせずにやめますか？\n（解答済みの問題の結果は保存されています。続きから再開したいときは「セーブして終了」を使ってください）',
      'Quit without saving?\n(Results for questions you answered are kept. To resume later, use "Save & exit".)',
      'Thoát mà không lưu?\n(Kết quả các câu đã trả lời vẫn được giữ. Muốn học tiếp sau, hãy dùng "Lưu và thoát".)',
      'Keluar tanpa simpan?\n(Keputusan soalan yang dijawab tetap disimpan. Untuk sambung kemudian, gunakan "Simpan & keluar".)',
      'Keluar tanpa menyimpan?\n(Hasil soal yang sudah dijawab tetap tersimpan. Untuk melanjutkan nanti, gunakan "Simpan & keluar".)',
      '¿Salir sin guardar?\n(Los resultados de las preguntas respondidas se conservan. Para continuar luego, usa "Guardar y salir".)',
      'ออกโดยไม่บันทึกใช่ไหม?\n(ผลของข้อที่ตอบแล้วยังถูกเก็บไว้ ถ้าจะเรียนต่อภายหลัง ให้ใช้ "บันทึกและออก")',
    ],
    'cat.vocabulary': ['語彙', 'Vocabulary', 'Từ vựng', 'Kosa kata', 'Kosakata', 'Vocabulario', 'คำศัพท์'],
    'cat.grammar': ['文法', 'Grammar', 'Ngữ pháp', 'Tatabahasa', 'Tata bahasa', 'Gramática', 'ไวยากรณ์'],
    'cat.sentence': ['文の組み立て', 'Sentence building', 'Sắp xếp câu', 'Susun ayat', 'Menyusun kalimat', 'Construir frases', 'เรียงประโยค'],
    'q.retry': ['もう一度', 'Try again', 'Làm lại', 'Cuba lagi', 'Coba lagi', 'Otra vez', 'อีกครั้ง'],
    'instr.order': ['文をならべかえてください', 'Put the words in order', 'Hãy sắp xếp thành câu', 'Susun perkataan menjadi ayat', 'Susun kata menjadi kalimat', 'Ordena las palabras', 'เรียงคำให้เป็นประโยค'],
    'instr.tokens': ['＿＿＿に入るものをえらんでください', 'Choose what goes in the blank', 'Chọn từ điền vào chỗ trống', 'Pilih jawapan untuk tempat kosong', 'Pilih jawaban untuk bagian kosong', 'Elige lo que va en el espacio', 'เลือกคำที่เติมในช่องว่าง'],
    'instr.choice': ['＿＿＿に入る最もよいものはどれですか', 'Which fits the blank best?', 'Đáp án nào phù hợp nhất với chỗ trống?', 'Manakah yang paling sesuai untuk tempat kosong?', 'Mana yang paling cocok untuk bagian kosong?', '¿Qué encaja mejor en el espacio?', 'ข้อใดเหมาะกับช่องว่างที่สุด?'],
    'speak.aria': ['音声を再生', 'Play audio', 'Phát âm thanh', 'Main audio', 'Putar audio', 'Reproducir audio', 'เล่นเสียง'],
    'answer.aria': ['回答エリア', 'Your answer', 'Câu trả lời', 'Jawapan anda', 'Jawabanmu', 'Tu respuesta', 'คำตอบของคุณ'],
    'bank.aria': ['選択肢', 'Choices', 'Lựa chọn', 'Pilihan', 'Pilihan', 'Opciones', 'ตัวเลือก'],
    'token.back': ['{t}（タップで戻す）', '{t} (tap to remove)', '{t} (chạm để bỏ)', '{t} (ketik untuk buang)', '{t} (ketuk untuk menghapus)', '{t} (toca para quitar)', '{t} (แตะเพื่อเอาออก)'],
    'mic.label': ['🎤 声で答える', '🎤 Answer by voice', '🎤 Trả lời bằng giọng nói', '🎤 Jawab dengan suara', '🎤 Jawab dengan suara', '🎤 Responder con la voz', '🎤 ตอบด้วยเสียง'],
    'mic.aria': ['声で答える', 'Answer by voice', 'Trả lời bằng giọng nói', 'Jawab dengan suara', 'Jawab dengan suara', 'Responder con la voz', 'ตอบด้วยเสียง'],
    'mic.listening': ['聞いています…答えを言ってください', 'Listening… say your answer', 'Đang nghe… hãy nói câu trả lời', 'Mendengar… sebutkan jawapan anda', 'Mendengarkan… ucapkan jawabanmu', 'Escuchando… di tu respuesta', 'กำลังฟัง… พูดคำตอบของคุณ'],
    'mic.heard': ['「{t}」と聞こえました。もう一度どうぞ', 'I heard “{t}”. Please try again.', 'Tôi nghe thấy “{t}”. Hãy thử lại.', 'Saya dengar “{t}”. Sila cuba lagi.', 'Terdengar “{t}”. Silakan coba lagi.', 'Escuché «{t}». Inténtalo de nuevo.', 'ได้ยินว่า “{t}” ลองอีกครั้งนะ'],
    'mic.notHeard': ['聞き取れませんでした。', "Sorry, I couldn't catch that.", 'Không nghe rõ.', 'Maaf, tidak dapat ditangkap.', 'Maaf, tidak terdengar jelas.', 'No te he entendido.', 'ฟังไม่ชัด'],
    'saveExit': ['💾 セーブして終了', '💾 Save & exit', '💾 Lưu và thoát', '💾 Simpan & keluar', '💾 Simpan & keluar', '💾 Guardar y salir', '💾 บันทึกและออก'],
    'check': ['チェック', 'Check', 'Kiểm tra', 'Semak', 'Periksa', 'Comprobar', 'ตรวจ'],
    'next': ['次へ', 'Continue', 'Tiếp', 'Seterusnya', 'Lanjut', 'Continuar', 'ต่อไป'],
    'gotIt': ['理解した', 'Got it', 'Đã hiểu', 'Faham', 'Mengerti', 'Entendido', 'เข้าใจแล้ว'],
    'fb.correct': ['せいかい！', 'Correct!', 'Chính xác!', 'Betul!', 'Benar!', '¡Correcto!', 'ถูกต้อง!'],
    'fb.wrong': ['どんまい！正解は…', "Don't worry! The answer is…", 'Không sao! Đáp án là…', 'Tak apa! Jawapannya…', 'Tidak apa-apa! Jawabannya…', '¡No pasa nada! La respuesta es…', 'ไม่เป็นไร! คำตอบคือ…'],
    'fb.combo': ['{n}問連続正解！その調子！', '{n} in a row! Keep it up!', 'Đúng {n} câu liên tiếp! Cố lên!', '{n} betul berturut-turut! Teruskan!', '{n} benar berturut-turut! Terus semangat!', '¡{n} seguidas! ¡Sigue así!', 'ถูก {n} ข้อติด! สู้ต่อไป!'],
    'fb.missStreak': ['どんまい！間違えても大丈夫。ゆっくりいこう', "Don't worry! Mistakes are fine. Take it slow.", 'Không sao! Sai cũng được. Cứ từ từ nhé.', 'Tak apa! Silap itu biasa. Perlahan-lahan.', 'Tidak apa-apa! Salah itu wajar. Pelan-pelan saja.', '¡No pasa nada! Equivocarse está bien. Con calma.', 'ไม่เป็นไร! ผิดได้ ค่อยๆ ไปนะ'],

    // ---- 完了・ストリーク ----
    'complete.title': ['レッスン完了！', 'Lesson complete!', 'Hoàn thành bài học!', 'Pelajaran selesai!', 'Pelajaran selesai!', '¡Lección completada!', 'จบบทเรียนแล้ว!'],
    'complete.questions': ['問題', 'Questions', 'Câu hỏi', 'Soalan', 'Soal', 'Preguntas', 'ข้อ'],
    'complete.accuracy': ['正答率', 'Accuracy', 'Tỉ lệ đúng', 'Ketepatan', 'Akurasi', 'Aciertos', 'ความแม่นยำ'],
    'complete.continue': ['つづける', 'Continue', 'Tiếp tục', 'Teruskan', 'Lanjutkan', 'Continuar', 'ต่อไป'],
    'complete.mistakes': ['間違えた問題もぜんぶ解き直しました！（やり直し {n} 回）', 'You redid every question you missed! ({n} retries)', 'Bạn đã làm lại tất cả câu sai! ({n} lần làm lại)', 'Anda mengulang semua soalan yang salah! ({n} kali cuba semula)', 'Kamu mengulang semua soal yang salah! ({n} kali ulang)', '¡Repetiste todas las preguntas falladas! ({n} reintentos)', 'คุณทำข้อที่ผิดซ้ำจนครบแล้ว! (ทำซ้ำ {n} ครั้ง)'],
    'complete.perfect': ['パーフェクト！すべて一発正解です 🎯', 'Perfect! All correct on the first try 🎯', 'Hoàn hảo! Đúng hết ngay lần đầu 🎯', 'Sempurna! Semua betul pada cubaan pertama 🎯', 'Sempurna! Semua benar pada percobaan pertama 🎯', '¡Perfecto! Todo correcto a la primera 🎯', 'สมบูรณ์แบบ! ถูกทุกข้อตั้งแต่ครั้งแรก 🎯'],
    'streak.title': ['日連続！その調子！', 'day streak! Keep it up!', 'ngày liên tiếp! Cố lên!', 'hari berturut-turut! Teruskan!', 'hari beruntun! Terus semangat!', 'días seguidos. ¡Sigue así!', 'วันต่อเนื่อง! สู้ต่อไป!'],
    'streak.home': ['ホームへ', 'Home', 'Về trang chủ', 'Laman utama', 'Beranda', 'Inicio', 'หน้าหลัก'],
    'streak.freezeUsed': ['🧊 フリーズを使ってストリークを守りました！', '🧊 A freeze protected your streak!', '🧊 Đã dùng đóng băng để giữ chuỗi ngày!', '🧊 Pembeku telah melindungi rentetan anda!', '🧊 Pembeku telah menjaga runtunanmu!', '🧊 ¡Un protector salvó tu racha!', '🧊 ใช้ตัวแช่แข็งรักษาสตรีคไว้แล้ว!'],
    'streak.reset': ['新しいストリークのスタート！毎日続けよう', 'A new streak begins! Keep going every day.', 'Bắt đầu chuỗi ngày mới! Hãy học mỗi ngày.', 'Rentetan baru bermula! Teruskan setiap hari.', 'Runtunan baru dimulai! Lanjutkan setiap hari.', '¡Empieza una nueva racha! Sigue cada día.', 'เริ่มสตรีคใหม่! มาเรียนทุกวันกัน'],
    'streak.bonus': ['🎁 7日連続ボーナス：フリーズを1つ獲得！', '🎁 7-day bonus: you earned a freeze!', '🎁 Thưởng 7 ngày: nhận 1 đóng băng!', '🎁 Bonus 7 hari: anda dapat satu pembeku!', '🎁 Bonus 7 hari: kamu dapat satu pembeku!', '🎁 Bonus de 7 días: ¡ganaste un protector!', '🎁 โบนัส 7 วัน: ได้ตัวแช่แข็ง 1 อัน!'],
    'streak.keep': ['明日もレッスンしてストリークを伸ばそう！', 'Come back tomorrow to grow your streak!', 'Ngày mai hãy học tiếp để kéo dài chuỗi ngày!', 'Kembali esok untuk memanjangkan rentetan!', 'Kembali besok untuk memperpanjang runtunan!', '¡Vuelve mañana para alargar tu racha!', 'พรุ่งนี้มาเรียนต่อเพื่อเพิ่มสตรีคนะ!'],

    // ---- お知らせ ----
    'toast.noData': ['問題データがありません。', 'No questions are available.', 'Không có dữ liệu câu hỏi.', 'Tiada data soalan.', 'Tidak ada data soal.', 'No hay preguntas disponibles.', 'ไม่มีข้อมูลคำถาม'],
    'toast.loadFail': ['問題データを読み込めませんでした。', 'Could not load the questions.', 'Không tải được câu hỏi.', 'Tidak dapat memuatkan soalan.', 'Gagal memuat soal.', 'No se pudieron cargar las preguntas.', 'โหลดคำถามไม่ได้'],
    'toast.practice': ['今日の復習は完了！練習モードです（復習日は変わりません）', "Today's reviews are done! Practice mode (review dates won't change).", 'Đã xong ôn tập hôm nay! Chế độ luyện tập (lịch ôn không đổi).', 'Ulang kaji hari ini selesai! Mod latihan (tarikh ulang kaji tidak berubah).', 'Ulasan hari ini selesai! Mode latihan (jadwal ulasan tidak berubah).', '¡Repasos de hoy hechos! Modo práctica (las fechas de repaso no cambian).', 'ทบทวนวันนี้ครบแล้ว! โหมดฝึกซ้อม (วันทบทวนไม่เปลี่ยน)'],
    'toast.resumeFail': ['セーブデータを読み込めなかったため、新しいレッスンを始めます', "Couldn't load your saved lesson, so a new one will start.", 'Không tải được bài đã lưu, sẽ bắt đầu bài mới.', 'Pelajaran tersimpan tidak dapat dimuatkan; pelajaran baru akan bermula.', 'Pelajaran tersimpan tidak bisa dimuat; pelajaran baru akan dimulai.', 'No se pudo cargar la lección guardada; empezará una nueva.', 'โหลดบทเรียนที่บันทึกไว้ไม่ได้ จะเริ่มบทเรียนใหม่'],
    'toast.resume': ['続きから再開します（残り {n} 問）', 'Resuming ({n} left)', 'Học tiếp (còn {n} câu)', 'Menyambung ({n} lagi)', 'Melanjutkan (sisa {n})', 'Continuando (quedan {n})', 'เรียนต่อ (เหลือ {n} ข้อ)'],
    'toast.saved': ['セーブしました。続き（残り {n} 問）はホームから再開できます', 'Saved. Resume the rest ({n} left) from Home.', 'Đã lưu. Học tiếp phần còn lại ({n} câu) từ trang chủ.', 'Disimpan. Sambung baki ({n} lagi) dari laman utama.', 'Tersimpan. Lanjutkan sisanya ({n}) dari beranda.', 'Guardado. Continúa el resto ({n}) desde Inicio.', 'บันทึกแล้ว เรียนต่อที่เหลือ ({n} ข้อ) ได้จากหน้าหลัก'],
    'toast.saveFail': ['セーブできませんでした（ブラウザの保存領域を確認してください）', "Couldn't save (check your browser's storage).", 'Không lưu được (hãy kiểm tra bộ nhớ trình duyệt).', 'Tidak dapat disimpan (semak storan pelayar).', 'Gagal menyimpan (periksa penyimpanan peramban).', 'No se pudo guardar (revisa el almacenamiento del navegador).', 'บันทึกไม่ได้ (ตรวจสอบพื้นที่เก็บข้อมูลของเบราว์เซอร์)'],
    'toast.noTts': ['このブラウザは音声読み上げに対応していません。', "This browser doesn't support text-to-speech.", 'Trình duyệt này không hỗ trợ đọc văn bản.', 'Pelayar ini tidak menyokong teks-ke-ucapan.', 'Peramban ini tidak mendukung teks-ke-suara.', 'Este navegador no admite lectura en voz alta.', 'เบราว์เซอร์นี้ไม่รองรับการอ่านออกเสียง'],
    'toast.exported': ['progress_backup.json を保存しました', 'Saved progress_backup.json', 'Đã lưu progress_backup.json', 'progress_backup.json disimpan', 'progress_backup.json tersimpan', 'Se guardó progress_backup.json', 'บันทึก progress_backup.json แล้ว'],
    'toast.exportFail': ['エクスポートに失敗しました：{e}', 'Export failed: {e}', 'Xuất thất bại: {e}', 'Eksport gagal: {e}', 'Ekspor gagal: {e}', 'Error al exportar: {e}', 'ส่งออกไม่สำเร็จ: {e}'],
    'toast.imported': ['学習データを読み込みました', 'Progress imported', 'Đã nhập dữ liệu học', 'Data pembelajaran diimport', 'Data belajar diimpor', 'Progreso importado', 'นำเข้าข้อมูลการเรียนแล้ว'],
    'toast.importFail': ['インポートできません：{e}', "Can't import: {e}", 'Không thể nhập: {e}', 'Tidak dapat import: {e}', 'Tidak bisa impor: {e}', 'No se puede importar: {e}', 'นำเข้าไม่ได้: {e}'],

    // ---- エラー ----
    'err.noFile': ['ファイルが選択されていません。', 'No file selected.', 'Chưa chọn tệp.', 'Tiada fail dipilih.', 'Belum memilih berkas.', 'No se seleccionó ningún archivo.', 'ยังไม่ได้เลือกไฟล์'],
    'err.readFail': ['ファイルを読み込めませんでした。', "Couldn't read the file.", 'Không đọc được tệp.', 'Tidak dapat membaca fail.', 'Gagal membaca berkas.', 'No se pudo leer el archivo.', 'อ่านไฟล์ไม่ได้'],
    'err.notJson': ['JSON として解析できません。', 'The file is not valid JSON.', 'Tệp không phải JSON hợp lệ.', 'Fail bukan JSON yang sah.', 'Berkas bukan JSON yang valid.', 'El archivo no es un JSON válido.', 'ไฟล์ไม่ใช่ JSON ที่ถูกต้อง'],
    'err.saveFail': ['LocalStorage へ保存できませんでした。', "Couldn't save to LocalStorage.", 'Không lưu được vào LocalStorage.', 'Tidak dapat disimpan ke LocalStorage.', 'Gagal menyimpan ke LocalStorage.', 'No se pudo guardar en LocalStorage.', 'บันทึกลง LocalStorage ไม่ได้'],
    'err.invalid': ['進捗データの形式が正しくありません（{e}）', 'The progress data is not in the right format ({e}).', 'Dữ liệu tiến độ sai định dạng ({e}).', 'Format data kemajuan tidak betul ({e}).', 'Format data kemajuan tidak benar ({e}).', 'Los datos de progreso no tienen el formato correcto ({e}).', 'รูปแบบข้อมูลความคืบหน้าไม่ถูกต้อง ({e})'],
    'err.noRecognition': ['このブラウザは音声認識に対応していません。', "This browser doesn't support speech recognition.", 'Trình duyệt này không hỗ trợ nhận dạng giọng nói.', 'Pelayar ini tidak menyokong pengecaman suara.', 'Peramban ini tidak mendukung pengenalan suara.', 'Este navegador no admite el reconocimiento de voz.', 'เบราว์เซอร์นี้ไม่รองรับการจดจำเสียง'],
    'err.not-allowed': ['マイクの使用が許可されていません。', 'Microphone access is not allowed.', 'Chưa cho phép dùng micro.', 'Akses mikrofon tidak dibenarkan.', 'Akses mikrofon tidak diizinkan.', 'No se permite el acceso al micrófono.', 'ไม่ได้รับอนุญาตให้ใช้ไมโครโฟน'],
    'err.no-speech': ['声が聞こえませんでした。', "I didn't hear anything.", 'Không nghe thấy giọng nói.', 'Tiada suara kedengaran.', 'Tidak ada suara terdengar.', 'No se oyó ninguna voz.', 'ไม่ได้ยินเสียง'],
    'err.audio-capture': ['マイクが見つかりません。', 'No microphone was found.', 'Không tìm thấy micro.', 'Mikrofon tidak ditemui.', 'Mikrofon tidak ditemukan.', 'No se encontró ningún micrófono.', 'ไม่พบไมโครโฟน'],
    'err.network': ['音声認識サービスに接続できません。', "Can't reach the speech recognition service.", 'Không kết nối được dịch vụ nhận dạng giọng nói.', 'Tidak dapat menyambung ke perkhidmatan pengecaman suara.', 'Tidak bisa terhubung ke layanan pengenalan suara.', 'No se puede conectar con el servicio de reconocimiento de voz.', 'เชื่อมต่อบริการจดจำเสียงไม่ได้'],
    'err.aborted': ['聞き取りを中止しました。', 'Listening stopped.', 'Đã dừng nghe.', 'Pendengaran dihentikan.', 'Mendengarkan dihentikan.', 'Se detuvo la escucha.', 'หยุดฟังแล้ว'],
    'err.recognition': ['音声認識エラー: {e}', 'Speech recognition error: {e}', 'Lỗi nhận dạng giọng nói: {e}', 'Ralat pengecaman suara: {e}', 'Kesalahan pengenalan suara: {e}', 'Error de reconocimiento de voz: {e}', 'ข้อผิดพลาดการจดจำเสียง: {e}'],

    // ---- JLS からの起動（docs: JLS の他のツールと同じ文言） ----
    'gate.title': ['利用制限', 'Access restricted', 'Truy cập bị hạn chế', 'Akses terhad', 'Akses dibatasi', 'Acceso restringido', 'จำกัดการเข้าถึง'],
    'gate.desc': [
      'ログイン後に Japanese Learning Studio (JLS) から起動してください。',
      'Please launch this tool from Japanese Learning Studio (JLS) after signing in.',
      'Vui lòng mở công cụ này từ Japanese Learning Studio (JLS) sau khi đăng nhập.',
      'Sila buka alat ini daripada Japanese Learning Studio (JLS) selepas log masuk.',
      'Silakan buka alat ini dari Japanese Learning Studio (JLS) setelah masuk.',
      'Abre esta herramienta desde Japanese Learning Studio (JLS) después de iniciar sesión.',
      'กรุณาเปิดเครื่องมือนี้จาก Japanese Learning Studio (JLS) หลังจากเข้าสู่ระบบ',
    ],
    'gate.open': ['JLSを開く', 'Open JLS', 'Mở JLS', 'Buka JLS', 'Buka JLS', 'Abrir JLS', 'เปิด JLS'],
  };

  let locale = FALLBACK;
  const listeners = [];

  function isLocale(l) {
    return CODES.includes(l);
  }

  function detect(preferred) {
    let param = null;
    try {
      param = new URLSearchParams(location.search).get('lang');
    } catch (_) {
      /* noop */
    }
    if (isLocale(param)) return param;
    try {
      const saved = localStorage.getItem(LOCALE_KEY);
      if (isLocale(saved)) return saved;
    } catch (_) {
      /* noop */
    }
    if (isLocale(preferred)) return preferred; // JLS のチケットに入っている言語
    const nav = (navigator.language || '').split('-')[0];
    return isLocale(nav) ? nav : FALLBACK;
  }

  function t(key, vars) {
    const row = S[key];
    let s = row ? row[CODES.indexOf(locale)] || row[CODES.indexOf(FALLBACK)] : key;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
    return s;
  }

  /** data-i18n（文字）/ data-i18n-aria / data-i18n-alt / data-i18n-title を反映 */
  function applyStatic(rootEl = document) {
    rootEl.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    rootEl.querySelectorAll('[data-i18n-aria]').forEach((el) => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
    rootEl.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      el.alt = t(el.dataset.i18nAlt);
    });
    rootEl.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.title = t(el.dataset.i18nTitle);
    });
  }

  function renderPicker() {
    document.querySelectorAll('.lang-picker').forEach((nav) => {
      nav.setAttribute('aria-label', t('lang.aria'));
      if (!nav.childElementCount) {
        LANGUAGES.forEach((l) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'lang-btn';
          b.dataset.locale = l.code;
          b.lang = l.code;
          b.title = l.name;
          b.setAttribute('aria-label', l.name);
          b.textContent = l.flag;
          b.addEventListener('click', () => setLocale(l.code));
          nav.appendChild(b);
        });
      }
      nav.querySelectorAll('.lang-btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.locale === locale)));
    });
  }

  function setLocale(l, { save = true } = {}) {
    if (!isLocale(l)) return;
    locale = l;
    document.documentElement.lang = l;
    if (save) {
      try {
        localStorage.setItem(LOCALE_KEY, l);
        // 再読み込みしても選んだ言語のまま（JLS から渡された ?lang= を書きかえる）
        const params = new URLSearchParams(location.search);
        if (params.has('lang')) {
          params.set('lang', l);
          history.replaceState(null, document.title, `${location.pathname}?${params}${location.hash}`);
        }
      } catch (_) {
        /* noop */
      }
    }
    applyStatic();
    renderPicker();
    listeners.forEach((fn) => fn(l));
  }

  /** 問題の意味（学習者の言語。日本語の画面では英語） */
  function meaning(q) {
    const tr = root.QUESTION_I18N && root.QUESTION_I18N[q.id];
    const loc = tr && tr[locale];
    if (loc && loc.m) return { text: loc.m, lang: locale };
    return { text: q.meaning || '', lang: 'en' };
  }

  /** 解説の訳（日本語の画面では null。原文の日本語解説は別に表示する） */
  function explanation(q) {
    if (locale === 'ja') return null;
    const tr = root.QUESTION_I18N && root.QUESTION_I18N[q.id];
    const loc = tr && tr[locale];
    return loc && loc.e ? { text: loc.e, lang: locale } : null;
  }

  /** 直近の曜日（1文字） */
  function weekdayNarrow(date) {
    try {
      return new Intl.DateTimeFormat(locale, { weekday: 'narrow' }).format(date);
    } catch (_) {
      return ['日', '月', '火', '水', '木', '金', '土'][date.getDay()];
    }
  }

  root.I18N = {
    LANGUAGES,
    CODES,
    detect,
    t,
    applyStatic,
    setLocale,
    get locale() {
      return locale;
    },
    onChange: (fn) => listeners.push(fn),
    meaning,
    explanation,
    weekdayNarrow,
  };
})(window);
