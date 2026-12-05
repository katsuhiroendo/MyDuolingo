/**
 * app.js — 全体オーケストレーション・イベントリスナー
 * 出題 → 回答判定 → フィードバック → SRS 更新 → ループ復習 → セッション完了（ストリーク更新）
 */
(function () {
  'use strict';

  const { AppStorage: Store, SRS, UI, Speech, BGM, I18N, JLSGate } = window;
  const t = (key, vars) => I18N.t(key, vars);
  const $ = (id) => document.getElementById(id);
  const QUESTIONS_URL = 'data/questions_sample.json';
  const LEVEL_KEY = 'jp_level';
  const LEVEL_OPTIONS = ['all', 'N5', 'N4', 'N3', 'N2'];

  function loadLevel() {
    try {
      const v = localStorage.getItem(LEVEL_KEY);
      return LEVEL_OPTIONS.includes(v) ? v : 'all';
    } catch (_) {
      return 'all';
    }
  }

  const state = {
    questions: [],
    byId: new Map(),
    progress: null,
    session: null,
    practice: false,
    level: loadLevel(), // 新しい問題を出すレベル
    combo: 0, // 連続正解
    missStreak: 0, // 連続ミス
    streakResult: null,
    speaking: false,
  };

  // ---------- データ読み込み ----------
  function isValidQuestion(q) {
    return (
      q &&
      typeof q.id === 'string' &&
      ['N5', 'N4', 'N3', 'N2'].includes(q.level) &&
      typeof q.prompt === 'string' &&
      typeof q.target === 'string' &&
      Array.isArray(q.tokens) &&
      q.tokens.length > 0
    );
  }

  async function loadQuestions() {
    let data = null;
    // file:// では fetch が CORS で失敗するため、同梱の JS データを使う
    if (location.protocol !== 'file:') {
      try {
        const res = await fetch(QUESTIONS_URL, { cache: 'no-cache' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        data = await res.json();
      } catch (e) {
        console.warn('問題データの取得に失敗したため同梱データを使用します:', e.message);
      }
    }
    if (!Array.isArray(data)) data = window.SAMPLE_QUESTIONS || [];
    const valid = data.filter(isValidQuestion);
    if (valid.length !== data.length) console.warn(`不正な問題データを ${data.length - valid.length} 件スキップしました。`);
    return valid;
  }

  // ---------- 画面 ----------
  function today() {
    return Store.todayStr();
  }

  function savedResume(day) {
    const saved = Store.loadSession(day);
    return saved ? { remaining: saved.queueIds.length - saved.index } : null;
  }

  function refreshHome() {
    const day = today();
    UI.renderHome({
      progress: state.progress,
      questions: state.questions,
      dueCount: SRS.countDue(state.questions, state.progress, day),
      newCount: SRS.countNew(state.questions, state.progress, { level: state.level }),
      today: day,
      level: state.level,
      resume: savedResume(day),
    });
  }

  function goHome() {
    Speech.stopListening();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    UI.hideFeedback();
    BGM.duck(null);
    state.session = null;
    refreshHome();
    UI.showScreen('home');
    BGM.play('home');
  }

  // ---------- セッション ----------
  function startSession() {
    if (!state.questions.length) {
      UI.toast(t('toast.noData'), true);
      return;
    }
    const day = today();
    if (resumeSession(day)) return;
    let queue = SRS.getDailySessionQueue(state.questions, state.progress, day, { level: state.level });
    state.practice = queue.length === 0;
    if (state.practice) {
      queue = SRS.getPracticeQueue(state.questions, state.progress, 5, { level: state.level });
      UI.toast(t('toast.practice'));
    }
    state.session = new SRS.Session(queue, state.progress, { updateSrs: !state.practice, today: day });
    state.combo = 0;
    state.missStreak = 0;
    UI.setProgress(0);
    UI.showScreen('lesson');
    BGM.play('lesson');
    showQuestion();
  }

  /** セーブしたレッスンがあれば再開する */
  function resumeSession(day) {
    const saved = Store.loadSession(day);
    if (!saved) return false;
    Store.clearSession();
    const session = SRS.Session.fromJSON(saved, state.byId, state.progress);
    if (!session) {
      UI.toast(t('toast.resumeFail'), true);
      return false;
    }
    state.session = session;
    state.practice = !!saved.practice;
    state.combo = Number.isInteger(saved.combo) ? saved.combo : 0;
    state.missStreak = Number.isInteger(saved.missStreak) ? saved.missStreak : 0;
    UI.setProgress(session.progressRatio);
    UI.showScreen('lesson');
    BGM.play('lesson');
    showQuestion();
    UI.toast(t('toast.resume', { n: session.remaining }));
    return true;
  }

  /** 今の位置をセーブしてホームへ */
  function saveAndExit() {
    const s = state.session;
    if (!s) return;
    // 回答済み（フィードバック表示中）なら次の問題から再開する
    if (UI.isFeedbackOpen()) {
      s.next();
      if (s.isComplete) {
        finishSession();
        return;
      }
    }
    const ok = Store.saveSession({
      ...s.toJSON(),
      practice: state.practice,
      combo: state.combo,
      missStreak: state.missStreak,
      savedDate: today(),
    });
    goHome();
    if (ok) UI.toast(t('toast.saved', { n: s.remaining }));
    else UI.toast(t('toast.saveFail'), true);
  }

  function modeFor(q) {
    return q.level === 'N5' || q.level === 'N4' ? 'tokens' : 'choice';
  }

  function showQuestion() {
    const q = state.session.current;
    UI.hideFeedback();
    UI.renderQuestion(q, {
      mode: modeFor(q),
      isRetry: state.session.attempted.has(q.id),
      streak: UI.visibleStreak(state.progress.streak, today()),
      onChange: (has) => UI.setCheckEnabled(has),
    });
    $('btn-mic').hidden = !Speech.isRecognitionSupported();
    $('btn-speak').hidden = !Speech.isTtsSupported();
  }

  function normalizeAnswer(s) {
    return String(s).replace(/[\s　]/g, '').normalize('NFKC');
  }

  function checkAnswer() {
    if (!state.session || UI.isFeedbackOpen() || !UI.hasAnswer()) return;
    const q = state.session.current;
    const answer = normalizeAnswer(UI.getAnswer());
    // 並べかえ問題では、語順を入れかえても正しい文を alternatives に持たせる
    const accepted = [q.target].concat(Array.isArray(q.alternatives) ? q.alternatives : []);
    const correct = accepted.some((a) => normalizeAnswer(a) === answer);
    submit(correct);
  }

  function submit(correct, heardText) {
    const q = state.session.current;
    Speech.stopListening();
    UI.lockAnswer();
    state.session.answer(correct);
    if (state.session.updateSrs) Store.saveProgress(state.progress);
    UI.setProgress(state.session.progressRatio);

    let pose;
    let message;
    if (correct) {
      state.combo += 1;
      state.missStreak = 0;
      if (state.combo >= 3 && state.combo % 3 === 0) {
        pose = 'keepitup';
        message = t('fb.combo', { n: state.combo });
      }
    } else {
      state.combo = 0;
      state.missStreak += 1;
      if (state.missStreak >= 2) message = t('fb.missStreak');
    }
    UI.showFeedback({ correct, question: q, heardText, pose, message });
    // 正解時は文全体を読み上げて定着を助ける
    if (correct) speakQuestion(q, true);
  }

  function continueSession() {
    if (!state.session) return;
    UI.hideFeedback();
    state.session.next();
    if (state.session.isComplete) finishSession();
    else showQuestion();
  }

  function finishSession() {
    const s = state.session;
    const day = today();
    Store.clearSession();
    state.streakResult = Store.checkAndUpdateStreak(state.progress, day);
    Store.saveProgress(state.progress);

    const firstTryCorrect = s.initialTotal - new Set(s.queue.slice(s.initialTotal).map((q) => q.id)).size;
    const accuracy = s.initialTotal ? Math.round((firstTryCorrect / s.initialTotal) * 100) : 100;
    UI.renderComplete({
      total: s.initialTotal,
      accuracy,
      note: s.mistakeCount
        ? t('complete.mistakes', { n: s.mistakeCount })
        : t('complete.perfect'),
    });
    UI.showScreen('complete');
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    $('btn-speak').classList.remove('is-speaking');
    BGM.duck(null);
    BGM.play('complete', { restart: true });
    state.session = null;
  }

  function afterComplete() {
    const r = state.streakResult;
    if (r && r.changed) {
      const notes = [];
      if (r.usedFreeze) notes.push(t('streak.freezeUsed'));
      if (r.reset) notes.push(t('streak.reset'));
      if (r.earnedFreeze) notes.push(t('streak.bonus'));
      if (!notes.length) notes.push(t('streak.keep'));
      UI.renderStreak({ streak: state.progress.streak.current, note: notes.join(' '), today: today() });
      UI.showScreen('streak');
    } else {
      goHome();
    }
  }

  // ---------- 音声 ----------
  function speakQuestion(q = state.session && state.session.current, full = false) {
    if (!q) return;
    const text = UI.stripRuby(q.audioText || q.prompt.replace(/＿+/g, q.target));
    const btn = $('btn-speak');
    const ok = Speech.speak(text, q.level, {
      onStart: () => {
        btn.classList.add('is-speaking');
        BGM.duck('speech');
      },
      onEnd: () => {
        btn.classList.remove('is-speaking');
        BGM.duck(null);
      },
    });
    if (!ok && !full) UI.toast(t('toast.noTts'), true);
  }

  async function listen() {
    const q = state.session && state.session.current;
    if (!q || UI.isFeedbackOpen()) return;
    const btn = $('btn-mic');
    const status = $('mic-status');
    if (btn.classList.contains('is-listening')) {
      Speech.stopListening();
      return;
    }
    btn.classList.add('is-listening');
    BGM.duck('silent'); // マイクが BGM を拾わないように
    status.textContent = t('mic.listening');
    try {
      const { matched, transcript } = await Speech.listenAndCheck(q);
      if (state.session && state.session.current === q && !UI.isFeedbackOpen()) {
        if (matched) {
          status.textContent = '';
          submit(true, transcript);
        } else {
          status.textContent = transcript ? t('mic.heard', { t: transcript }) : t('mic.notHeard');
        }
      }
    } catch (e) {
      status.textContent = errorText(e);
    } finally {
      btn.classList.remove('is-listening');
      BGM.duck(null);
    }
  }

  // ---------- インポート / エクスポート ----------
  function handleExport() {
    try {
      Store.exportProgress(state.progress);
      UI.toast(t('toast.exported'));
    } catch (e) {
      UI.toast(t('toast.exportFail', { e: e.message }), true);
    }
  }

  async function handleImport(e) {
    const input = e.target;
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    try {
      state.progress = await Store.importProgress(file);
      Store.clearSession(); // 進捗が入れかわったので途中のレッスンは破棄
      goHome();
      UI.toast(t('toast.imported'));
    } catch (err) {
      UI.toast(t('toast.importFail', { e: errorText(err) }), true);
    }
  }

  function setLevel(level, focus) {
    if (!LEVEL_OPTIONS.includes(level)) return;
    state.level = level;
    try {
      localStorage.setItem(LEVEL_KEY, level);
    } catch (_) {
      /* 保存できなくても今回は有効 */
    }
    refreshHome();
    if (focus) {
      const b = document.querySelector(`#level-picker [data-level="${level}"]`);
      if (b) b.focus();
    }
  }

  // ---------- イベント ----------
  function bindEvents() {
    $('btn-start').addEventListener('click', startSession);
    $('btn-check').addEventListener('click', checkAnswer);
    $('btn-continue').addEventListener('click', continueSession);
    $('btn-quit').addEventListener('click', () => {
      if (window.confirm(t('quit.confirm'))) {
        Store.clearSession();
        goHome();
      }
    });
    $('btn-after-complete').addEventListener('click', afterComplete);
    $('btn-home').addEventListener('click', goHome);
    $('btn-speak').addEventListener('click', () => speakQuestion());
    $('btn-mic').addEventListener('click', listen);
    $('btn-save-exit').addEventListener('click', saveAndExit);
    $('btn-export').addEventListener('click', handleExport);
    const picker = $('level-picker');
    picker.addEventListener('click', (e) => {
      const b = e.target.closest('[data-level]');
      if (b) setLevel(b.dataset.level, true);
    });
    // ラジオグループの矢印キー操作
    picker.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const i = (LEVEL_OPTIONS.indexOf(state.level) + step + LEVEL_OPTIONS.length) % LEVEL_OPTIONS.length;
      setLevel(LEVEL_OPTIONS[i], true);
    });
    $('import-file').addEventListener('change', handleImport);
    document.querySelectorAll('.bgm-toggle').forEach((b) => b.addEventListener('click', () => BGM.toggleMuted()));
    BGM.onMuteChange(updateBgmButtons);
    I18N.onChange(() => {
      updateBgmButtons(BGM.isMuted());
      if ($('screen-home').classList.contains('is-active') && state.progress) refreshHome();
    });

    document.addEventListener('keydown', (e) => {
      if (!$('screen-lesson').classList.contains('is-active')) return;
      if (e.target.tagName === 'BUTTON' && e.key === 'Enter') return; // ボタン自身のクリックに任せる
      if (e.key === 'Enter') {
        e.preventDefault();
        if (UI.isFeedbackOpen()) continueSession();
        else checkAnswer();
      } else if (/^[1-9]$/.test(e.key) && !UI.isFeedbackOpen()) {
        UI.selectChoiceByIndex(Number(e.key) - 1);
      }
    });
  }

  function updateBgmButtons(muted) {
    document.querySelectorAll('.bgm-toggle').forEach((b) => {
      b.textContent = muted ? '🔇' : '🎵';
      b.classList.toggle('is-muted', muted);
      b.setAttribute('aria-label', t(muted ? 'bgm.play' : 'bgm.mute'));
    });
  }

  /** 保存・音声のエラーを表示言語で（コードがなければ原文） */
  function errorText(e) {
    if (!e) return '';
    if (e.code === 'invalid') {
      const field = (String(e.message).match(/[A-Za-z][\w.]*/) || ['data'])[0];
      return t('err.invalid', { e: field });
    }
    if (e.code === 'recognition') return t('err.recognition', { e: e.detail || '' });
    if (e.code) return t(`err.${e.code}`);
    return e.message;
  }

  async function init() {
    // JLS から起動したときだけ使える（他の JLS ツールと同じ）
    const session = await JLSGate.ready;
    I18N.setLocale(I18N.detect(session && session.locale), { save: false });
    if (!session) {
      JLSGate.showGate();
      return;
    }
    Store.setUser(session.uid);
    document.body.classList.remove('is-locked');
    UI.preloadMascot();
    bindEvents();
    state.progress = Store.loadProgress();
    state.questions = await loadQuestions();
    state.byId = new Map(state.questions.map((q) => [q.id, q]));
    if (!state.questions.length) UI.toast(t('toast.loadFail'), true);
    goHome();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
