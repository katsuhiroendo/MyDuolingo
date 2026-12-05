/**
 * srs.js — Leitner 5-box SRS エンジンとセッションキュー管理
 */
(function (root) {
  'use strict';

  const S = root.AppStorage || (typeof require !== 'undefined' ? require('./storage.js') : null);

  /** 箱ごとの次回出題までの日数 */
  const BOX_INTERVALS = { 1: 1, 2: 3, 3: 7, 4: 14, 5: 30 };
  const MAX_DUE = 10;
  const MAX_NEW = 5;
  const SESSION_SIZE = 15;

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /**
   * 回答結果を進捗に反映する（progress を直接変更）
   * 正解: box<5 なら box++、次回 = 今日 + 間隔
   * 誤答: box=1、次回 = 明日
   */
  function updateItem(progress, id, isCorrect, today = S.todayStr()) {
    const prev = progress.items[id];
    const item = prev
      ? { ...prev }
      : { box: 0, nextReviewDate: today, consecutiveCorrect: 0, mistakes: 0 }; // box0 = 未学習

    if (isCorrect) {
      item.box = Math.min(5, Math.max(1, item.box + 1));
      item.consecutiveCorrect += 1;
      item.nextReviewDate = S.addDays(today, BOX_INTERVALS[item.box]);
    } else {
      item.box = 1;
      item.consecutiveCorrect = 0;
      item.mistakes += 1;
      item.nextReviewDate = S.addDays(today, 1);
    }
    progress.items[id] = item;
    return item;
  }

  /** level が 'all' / 未指定なら全問、'N5' などならそのレベルだけ */
  function inLevel(q, level) {
    return !level || level === 'all' || q.level === level;
  }

  /**
   * 今日のセッションキューを生成
   * - nextReviewDate <= 今日 の復習アイテム（期日の古い順、最大10）
   * - 未学習アイテム（最大5）… level を指定するとそのレベルからだけ補充
   * - 合計最大15問をシャッフル
   * 復習はレベルに関係なく出題する（覚えた問題を忘れないため）
   */
  function getDailySessionQueue(questions, progress, today = S.todayStr(), { level = 'all' } = {}) {
    const due = questions
      .filter((q) => progress.items[q.id] && progress.items[q.id].nextReviewDate <= today)
      .sort((a, b) => progress.items[a.id].nextReviewDate.localeCompare(progress.items[b.id].nextReviewDate))
      .slice(0, MAX_DUE);
    const fresh = questions.filter((q) => !progress.items[q.id] && inLevel(q, level)).slice(0, MAX_NEW);
    return shuffle(due.concat(fresh).slice(0, SESSION_SIZE));
  }

  /** 期日前のアイテムを含む練習用キュー（次回日が近い順） */
  function getPracticeQueue(questions, progress, size = 5, { level = 'all' } = {}) {
    const sorted = questions.filter((q) => inLevel(q, level)).sort((a, b) => {
      const da = progress.items[a.id] ? progress.items[a.id].nextReviewDate : '0000-00-00';
      const db = progress.items[b.id] ? progress.items[b.id].nextReviewDate : '0000-00-00';
      return da.localeCompare(db);
    });
    return shuffle(sorted.slice(0, size));
  }

  function countDue(questions, progress, today = S.todayStr()) {
    return questions.filter((q) => progress.items[q.id] && progress.items[q.id].nextReviewDate <= today).length;
  }

  function countNew(questions, progress, { level = 'all' } = {}) {
    return questions.filter((q) => !progress.items[q.id] && inLevel(q, level)).length;
  }

  /**
   * セッション内ループ復習を管理するクラス
   * - 誤答した問題はキュー末尾へ push。全問正解でセッション完了
   * - SRS 更新は各問題の最初の回答時のみ（降格は最初の誤答時に1度だけ）
   */
  class Session {
    constructor(queue, progress, { updateSrs = true, today = S.todayStr() } = {}) {
      this.queue = queue.slice();
      this.initialTotal = queue.length;
      this.index = 0;
      this.correctCount = 0; // 正解して完了した問題数（ユニーク）
      this.attempted = new Set();
      this.progress = progress;
      this.updateSrs = updateSrs;
      this.today = today;
      this.mistakeCount = 0;
    }

    get current() {
      return this.queue[this.index] || null;
    }

    get isComplete() {
      return this.index >= this.queue.length;
    }

    get progressRatio() {
      return this.initialTotal === 0 ? 1 : this.correctCount / this.initialTotal;
    }

    /** 現在の問題に回答 */
    answer(isCorrect) {
      const q = this.current;
      if (!q) return null;
      const firstAttempt = !this.attempted.has(q.id);
      this.attempted.add(q.id);

      if (firstAttempt && this.updateSrs) {
        updateItem(this.progress, q.id, isCorrect, this.today);
      }
      if (isCorrect) {
        this.correctCount += 1;
      } else {
        this.mistakeCount += 1;
        this.queue.push(q); // セッション末尾で再出題
      }
      return { question: q, isCorrect, firstAttempt };
    }

    next() {
      this.index += 1;
      return this.current;
    }

    /** 途中セーブ用（問題は ID で保存） */
    toJSON() {
      return {
        queueIds: this.queue.map((q) => q.id),
        index: this.index,
        initialTotal: this.initialTotal,
        correctCount: this.correctCount,
        attempted: Array.from(this.attempted),
        mistakeCount: this.mistakeCount,
        updateSrs: this.updateSrs,
        today: this.today,
      };
    }

    /**
     * セーブデータから復元。問題が見つからないなど不正なら null
     * @param {object} data toJSON() の結果
     * @param {Map<string,object>} byId 問題 ID → 問題
     */
    static fromJSON(data, byId, progress) {
      if (!data || !Array.isArray(data.queueIds) || !Number.isInteger(data.index)) return null;
      const queue = data.queueIds.map((id) => byId.get(id));
      if (queue.some((q) => !q) || data.index < 0 || data.index >= queue.length) return null;
      const s = new Session([], progress, { updateSrs: data.updateSrs !== false, today: data.today });
      s.queue = queue;
      s.index = data.index;
      s.initialTotal = Number.isInteger(data.initialTotal) ? data.initialTotal : queue.length;
      s.correctCount = Number.isInteger(data.correctCount) ? data.correctCount : 0;
      s.attempted = new Set(Array.isArray(data.attempted) ? data.attempted : []);
      s.mistakeCount = Number.isInteger(data.mistakeCount) ? data.mistakeCount : 0;
      return s;
    }

    /** 残りの問題数（やり直し分を含む） */
    get remaining() {
      return Math.max(0, this.queue.length - this.index);
    }
  }

  const SRS = {
    BOX_INTERVALS,
    MAX_DUE,
    MAX_NEW,
    SESSION_SIZE,
    shuffle,
    inLevel,
    updateItem,
    getDailySessionQueue,
    getPracticeQueue,
    countDue,
    countNew,
    Session,
  };

  root.SRS = SRS;
  if (typeof module !== 'undefined' && module.exports) module.exports = SRS;
})(typeof window !== 'undefined' ? window : globalThis);
