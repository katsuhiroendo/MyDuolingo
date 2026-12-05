/**
 * ui.js — DOM レンダリング（トークン、プログレスバー、ルビ、フィードバック、マスコット）
 */
(function (root) {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const LEVELS = ['N5', 'N4', 'N3', 'N2'];
  const CATEGORY_LABELS = { vocabulary: '語彙', grammar: '文法', sentence: '文の組み立て' };

  /** しばお — ポーズと表示タイミング */
  const MASCOT = {
    hello: { src: 'assets/shibo/hello.png', alt: '手をあげて挨拶するしばお' },
    correct: { src: 'assets/shibo/correct.png', alt: '飛び跳ねて喜ぶしばお' },
    thinking: { src: 'assets/shibo/thinking.png', alt: '教科書を持って考えるしばお' },
    dontmind: { src: 'assets/shibo/dontmind.png', alt: '頭をかいて励ますしばお' },
    keepitup: { src: 'assets/shibo/keepitup.png', alt: '炎を背負ってガッツポーズするしばお' },
    congrats: { src: 'assets/shibo/congrats.png', alt: 'トロフィーを掲げるしばお' },
  };

  function preloadMascot() {
    Object.values(MASCOT).forEach((m) => {
      const img = new Image();
      img.src = m.src;
    });
  }

  function setMascot(imgEl, pose) {
    const m = MASCOT[pose];
    if (!m || !imgEl) return;
    if (imgEl.getAttribute('src') !== m.src) imgEl.src = m.src;
    imgEl.alt = m.alt;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /** {漢字|かんじ} → <ruby>漢字<rt>かんじ</rt></ruby>（それ以外はエスケープ） */
  function renderRuby(text) {
    return escapeHtml(text)
      .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>')
      .replace(/＿+/g, '<span class="blank">$&</span>');
  }

  /** ルビ記法を取り除いたプレーンテキスト（読み上げ用） */
  function stripRuby(text) {
    return String(text).replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '$1');
  }

  function showScreen(name) {
    document.querySelectorAll('.screen').forEach((el) => el.classList.toggle('is-active', el.id === `screen-${name}`));
    window.scrollTo(0, 0);
  }

  function setProgress(ratio) {
    const pct = Math.max(0, Math.min(100, Math.round(ratio * 100)));
    $('progress-fill').style.width = `${pct}%`;
    $('progress').setAttribute('aria-valuenow', String(pct));
  }

  // ---------- 問題描画 ----------
  let current = null; // { mode, tokens:[{id,text}], placed:[id], selected:id|null, locked, onChange }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /**
   * @param {object} q 問題
   * @param {{mode:'tokens'|'choice', isRetry:boolean, streak:number, onChange:Function}} opts
   */
  function renderQuestion(q, opts) {
    const mode = opts.mode;
    current = {
      mode,
      tokens: shuffle(q.tokens).map((text, i) => ({ id: i, text })),
      placed: [],
      selected: null,
      locked: false,
      onChange: opts.onChange || (() => {}),
    };

    const levelEl = $('q-level');
    levelEl.textContent = q.level;
    levelEl.className = `badge ${q.level}`;
    $('q-category').textContent = CATEGORY_LABELS[q.category] || q.category;
    $('q-retry').hidden = !opts.isRetry;
    $('lesson-streak').textContent = String(opts.streak);
    setMascot($('lesson-mascot'), 'thinking');

    $('q-instruction').textContent =
      q.category === 'sentence'
        ? '文をならべかえてください'
        : mode === 'tokens'
          ? '＿＿＿に入るものをえらんでください'
          : '＿＿＿に入る最もよいものはどれですか';
    $('q-prompt').innerHTML = renderRuby(q.prompt);
    $('q-meaning').textContent = q.category === 'sentence' ? '' : q.meaning || '';

    $('answer-area').classList.toggle('is-choice', mode === 'choice');
    $('token-bank').classList.toggle('is-choice', mode === 'choice');
    $('mic-status').textContent = '';
    setCheckEnabled(false);
    drawTokens();
  }

  function drawTokens() {
    const bank = $('token-bank');
    const area = $('answer-area');
    bank.innerHTML = '';
    area.innerHTML = '';

    if (current.mode === 'choice') {
      current.tokens.forEach((t, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chip choice' + (current.selected === t.id ? ' is-selected' : '');
        b.setAttribute('aria-pressed', String(current.selected === t.id));
        b.innerHTML = `<span class="key">${i + 1}</span><span lang="ja">${renderRuby(t.text)}</span>`;
        b.disabled = current.locked;
        b.addEventListener('click', () => selectChoice(t.id));
        bank.appendChild(b);
      });
      return;
    }

    current.tokens.forEach((t) => {
      const placed = current.placed.includes(t.id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip' + (placed ? ' is-placeholder' : '');
      b.lang = 'ja';
      b.innerHTML = renderRuby(t.text);
      b.disabled = current.locked || placed;
      if (placed) b.setAttribute('aria-hidden', 'true');
      b.addEventListener('click', () => placeToken(t.id));
      bank.appendChild(b);
    });
    current.placed.forEach((id) => {
      const t = current.tokens.find((x) => x.id === id);
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.lang = 'ja';
      b.innerHTML = renderRuby(t.text);
      b.disabled = current.locked;
      b.setAttribute('aria-label', `${stripRuby(t.text)}（タップで戻す）`);
      b.addEventListener('click', () => unplaceToken(id));
      area.appendChild(b);
    });
  }

  function placeToken(id) {
    if (current.locked || current.placed.includes(id)) return;
    current.placed.push(id);
    drawTokens();
    current.onChange(hasAnswer());
  }

  function unplaceToken(id) {
    if (current.locked) return;
    current.placed = current.placed.filter((x) => x !== id);
    drawTokens();
    current.onChange(hasAnswer());
  }

  function selectChoice(id) {
    if (current.locked) return;
    current.selected = current.selected === id ? null : id;
    drawTokens();
    current.onChange(hasAnswer());
  }

  /** キーボード 1〜n で選択肢を選ぶ */
  function selectChoiceByIndex(i) {
    if (!current || current.mode !== 'choice' || current.locked || !current.tokens[i]) return;
    selectChoice(current.tokens[i].id);
  }

  function hasAnswer() {
    if (!current) return false;
    return current.mode === 'choice' ? current.selected !== null : current.placed.length > 0;
  }

  /** 現在の回答文字列（トークンを連結） */
  function getAnswer() {
    if (!current) return '';
    if (current.mode === 'choice') {
      const t = current.tokens.find((x) => x.id === current.selected);
      return t ? t.text : '';
    }
    return current.placed.map((id) => current.tokens.find((x) => x.id === id).text).join('');
  }

  function lockAnswer() {
    if (!current) return;
    current.locked = true;
    drawTokens();
  }

  // ---------- フィードバック ----------
  /**
   * @param {{correct:boolean, question:object, heardText?:string, pose?:string, message?:string}} p
   */
  function showFeedback({ correct, question, heardText, pose, message }) {
    const sheet = $('sheet');
    sheet.classList.remove('is-correct', 'is-wrong');
    // 再表示時にアニメーションをやり直す
    void sheet.offsetWidth;
    sheet.classList.add(correct ? 'is-correct' : 'is-wrong');
    setMascot($('sheet-mascot'), pose || (correct ? 'correct' : 'dontmind'));

    $('sheet-title').textContent = message || (correct ? 'せいかい！' : 'どんまい！正解は…');
    if (correct) {
      $('sheet-answer').innerHTML = heardText ? `🎤「${escapeHtml(heardText)}」` : '';
      $('sheet-explain').textContent = '';
    } else {
      const full = question.audioText || question.target;
      $('sheet-answer').innerHTML = `${renderRuby(question.target)}<br><small>${escapeHtml(stripRuby(full))}</small>`;
      $('sheet-explain').innerHTML = renderRuby(question.explanation || '');
    }
    const btn = $('btn-continue');
    btn.textContent = correct ? '次へ' : '理解した';
    sheet.classList.add('is-open');
    $('btn-check').hidden = true;
    setTimeout(() => btn.focus(), 50);
  }

  function hideFeedback() {
    $('sheet').classList.remove('is-open');
    $('btn-check').hidden = false;
  }

  function isFeedbackOpen() {
    return $('sheet').classList.contains('is-open');
  }

  function setCheckEnabled(enabled) {
    $('btn-check').disabled = !enabled;
  }

  // ---------- ホーム / 完了 / ストリーク ----------
  /** 表示上のストリーク（途切れていてフリーズもなければ 0） */
  function visibleStreak(streak, today) {
    const yesterday = root.AppStorage.addDays(today, -1);
    const s = streak;
    const alive =
      s.lastCompletedDate === today || s.lastCompletedDate === yesterday || (s.freezeCount > 0 && s.current > 0);
    return alive ? s.current : 0;
  }

  function renderHome({ progress, questions, dueCount, newCount, today, level = 'all', resume = null }) {
    const s = progress.streak;
    const doneToday = s.lastCompletedDate === today;
    const shown = visibleStreak(s, today);

    $('home-streak').textContent = String(shown);
    $('hero-streak').textContent = String(shown);
    $('freeze-count').textContent = `${s.freezeCount} / ${root.AppStorage.MAX_FREEZE}`;

    // しばお: 継続中で今日まだなら「その調子！」、それ以外は「こんにちは！」
    if (shown > 0 && !doneToday) {
      setMascot($('home-mascot'), 'keepitup');
      $('home-bubble').textContent = `その調子！今日も続けて ${shown + 1}日目にしよう！`;
      $('hero-message').textContent = 'ストリークを守ろう 🔥';
    } else if (doneToday) {
      setMascot($('home-mascot'), 'hello');
      $('home-bubble').textContent = '今日のレッスンは達成済み！また明日ね！';
      $('hero-message').textContent = '復習が残っていれば練習もできます';
    } else {
      setMascot($('home-mascot'), 'hello');
      $('home-bubble').textContent = 'こんにちは！いっしょに日本語をがんばろう！';
      $('hero-message').textContent = '今日のレッスンを始めましょう！';
    }

    $('stat-due').textContent = String(dueCount);
    $('stat-new').textContent = String(newCount);
    $('stat-mastered').textContent = String(Object.values(progress.items).filter((i) => i.box === 5).length);

    const list = $('level-list');
    list.innerHTML = '';
    LEVELS.forEach((lv) => {
      const qs = questions.filter((q) => q.level === lv);
      if (!qs.length) return;
      const learned = qs.filter((q) => progress.items[q.id]).length;
      const score = qs.reduce((sum, q) => sum + (progress.items[q.id] ? progress.items[q.id].box : 0), 0);
      const pct = Math.round((score / (qs.length * 5)) * 100);
      const row = document.createElement('div');
      row.className = 'level-row' + (level !== 'all' && level !== lv ? ' is-dim' : '');
      row.innerHTML = `<span class="badge ${lv}">${lv}</span>
        <div class="level-bar" role="progressbar" aria-label="${lv} の習熟度" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><div style="width:${pct}%"></div></div>
        <span class="level-count">${learned}/${qs.length}</span>`;
      list.appendChild(row);
    });

    document.querySelectorAll('#level-picker [data-level]').forEach((b) => {
      b.setAttribute('aria-checked', String(b.dataset.level === level));
      b.tabIndex = b.dataset.level === level ? 0 : -1;
    });
    const label = level === 'all' ? 'すべてのレベル（N5から順に）' : `${level}`;
    $('level-picker-note').textContent =
      newCount > 0
        ? `${label}の新しい問題が出ます。復習はすべてのレベルから出題されます。`
        : `${label}の新しい問題はすべて学習しました。復習はすべてのレベルから出題されます。`;

    $('btn-start').textContent = resume
      ? `続きから再開（残り ${resume.remaining} 問）`
      : dueCount + newCount > 0
        ? 'レッスンを始める'
        : `練習する（${level === 'all' ? '全レベル' : level}）`;
  }

  function renderComplete({ total, accuracy, note }) {
    $('complete-total').textContent = String(total);
    $('complete-accuracy').textContent = `${accuracy}%`;
    $('complete-note').textContent = note;
  }

  /** ストリーク画面：直近7日のドット（今日を含む連続日数ぶん点灯） */
  function renderStreak({ streak, note, today }) {
    $('streak-big').textContent = String(streak);
    $('streak-note').textContent = note;
    const days = ['日', '月', '火', '水', '木', '金', '土'];
    const wrap = $('week-dots');
    wrap.innerHTML = '';
    for (let i = 6; i >= 0; i--) {
      const d = root.AppStorage.parseDate(root.AppStorage.addDays(today, -i));
      const span = document.createElement('span');
      span.textContent = days[d.getDay()];
      if (i < streak) span.className = 'on';
      wrap.appendChild(span);
    }
  }

  let toastTimer = null;
  function toast(message, isError = false) {
    const el = $('toast');
    el.textContent = message;
    el.classList.toggle('is-error', isError);
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-visible'), isError ? 4500 : 2800);
  }

  root.UI = {
    MASCOT,
    preloadMascot,
    setMascot,
    escapeHtml,
    renderRuby,
    stripRuby,
    showScreen,
    setProgress,
    renderQuestion,
    selectChoiceByIndex,
    hasAnswer,
    getAnswer,
    lockAnswer,
    showFeedback,
    hideFeedback,
    isFeedbackOpen,
    setCheckEnabled,
    visibleStreak,
    renderHome,
    renderComplete,
    renderStreak,
    toast,
  };
})(window);
