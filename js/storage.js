/**
 * storage.js — LocalStorage 永続化・ストリーク判定・JSON インポート/エクスポート
 */
(function (root) {
  'use strict';

  const BASE_STORAGE_KEY = 'jp_learning_progress';
  const BASE_SESSION_KEY = 'jp_saved_session';
  let STORAGE_KEY = BASE_STORAGE_KEY;
  let SESSION_KEY = BASE_SESSION_KEY;

  /** JLS の利用者ごとに保存先を分ける（同じ端末を複数の生徒が使っても混ざらない） */
  function setUser(uid) {
    const suffix = uid ? `:${uid}` : '';
    STORAGE_KEY = BASE_STORAGE_KEY + suffix;
    SESSION_KEY = BASE_SESSION_KEY + suffix;
  }

  /** 画面で翻訳するためのコード付きエラー（message は日本語の原文） */
  function codedError(code, message) {
    const e = new Error(message);
    e.code = code;
    return e;
  }
  const MAX_FREEZE = 2;
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  // ---- 日付ユーティリティ（ローカルタイムの YYYY-MM-DD） ----
  function formatDate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function parseDate(str) {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  }

  function todayStr() {
    return formatDate(new Date());
  }

  function addDays(dateStr, days) {
    const d = parseDate(dateStr);
    d.setDate(d.getDate() + days);
    return formatDate(d);
  }

  // ---- バックエンド（テスト時に差し替え可能） ----
  let backend = typeof localStorage !== 'undefined' ? localStorage : null;

  function setBackend(b) {
    backend = b;
  }

  function createDefaultProgress() {
    return {
      streak: { current: 0, lastCompletedDate: null, freezeCount: 1 },
      items: {},
    };
  }

  /** 進捗オブジェクトの形式を検証。正しければ正規化したコピーを返し、不正なら Error を投げる */
  function validateProgress(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new Error('進捗データの形式が正しくありません（オブジェクトではありません）。');
    }
    const s = data.streak;
    if (!s || typeof s !== 'object') throw new Error('streak がありません。');
    if (!Number.isInteger(s.current) || s.current < 0) throw new Error('streak.current が不正です。');
    if (s.lastCompletedDate !== null && !(typeof s.lastCompletedDate === 'string' && DATE_RE.test(s.lastCompletedDate))) {
      throw new Error('streak.lastCompletedDate が不正です。');
    }
    if (!Number.isInteger(s.freezeCount) || s.freezeCount < 0) throw new Error('streak.freezeCount が不正です。');
    if (!data.items || typeof data.items !== 'object' || Array.isArray(data.items)) {
      throw new Error('items がありません。');
    }
    const items = {};
    for (const [id, it] of Object.entries(data.items)) {
      if (!it || typeof it !== 'object') throw new Error(`items.${id} が不正です。`);
      if (!Number.isInteger(it.box) || it.box < 1 || it.box > 5) throw new Error(`items.${id}.box は 1〜5 の整数である必要があります。`);
      if (typeof it.nextReviewDate !== 'string' || !DATE_RE.test(it.nextReviewDate)) {
        throw new Error(`items.${id}.nextReviewDate が不正です。`);
      }
      items[id] = {
        box: it.box,
        nextReviewDate: it.nextReviewDate,
        consecutiveCorrect: Number.isInteger(it.consecutiveCorrect) ? it.consecutiveCorrect : 0,
        mistakes: Number.isInteger(it.mistakes) ? it.mistakes : 0,
      };
    }
    return {
      streak: {
        current: s.current,
        lastCompletedDate: s.lastCompletedDate,
        freezeCount: Math.min(s.freezeCount, MAX_FREEZE),
      },
      items,
    };
  }

  /** LocalStorage から読み込み。存在しない／壊れている場合は初期値で初期化 */
  function loadProgress() {
    if (!backend) return createDefaultProgress();
    let raw = null;
    try {
      raw = backend.getItem(STORAGE_KEY);
    } catch (e) {
      console.warn('LocalStorage を読み込めません:', e);
      return createDefaultProgress();
    }
    if (!raw) {
      const fresh = createDefaultProgress();
      saveProgress(fresh);
      return fresh;
    }
    try {
      return validateProgress(JSON.parse(raw));
    } catch (e) {
      console.warn('保存データが壊れているため初期化します:', e.message);
      const fresh = createDefaultProgress();
      saveProgress(fresh);
      return fresh;
    }
  }

  function saveProgress(progress) {
    if (!backend) return false;
    try {
      backend.setItem(STORAGE_KEY, JSON.stringify(progress));
      return true;
    } catch (e) {
      console.warn('LocalStorage へ保存できません:', e);
      return false;
    }
  }

  // ---- 途中セーブしたレッスン ----
  function saveSession(data) {
    if (!backend) return false;
    try {
      backend.setItem(SESSION_KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.warn('レッスンをセーブできません:', e);
      return false;
    }
  }

  /** 今日セーブしたレッスンだけを返す（日付が変わったものは破棄） */
  function loadSession(today = todayStr()) {
    if (!backend) return null;
    try {
      const raw = backend.getItem(SESSION_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data || data.savedDate !== today) {
        clearSession();
        return null;
      }
      return data;
    } catch (_) {
      clearSession();
      return null;
    }
  }

  function clearSession() {
    if (!backend) return;
    try {
      backend.removeItem(SESSION_KEY);
    } catch (_) {
      /* noop */
    }
  }

  /**
   * セッション完了時のストリーク更新（progress を直接変更して返す）
   * @returns {{changed:boolean, usedFreeze:boolean, earnedFreeze:boolean, reset:boolean}}
   */
  function checkAndUpdateStreak(progress, today = todayStr()) {
    const s = progress.streak;
    const yesterday = addDays(today, -1);
    const result = { changed: false, usedFreeze: false, earnedFreeze: false, reset: false };

    if (s.lastCompletedDate === today) return result; // 今日は達成済み

    if (s.lastCompletedDate === yesterday) {
      s.current += 1;
    } else if (s.lastCompletedDate === null) {
      s.current = 1;
    } else if (s.lastCompletedDate < yesterday) {
      if (s.freezeCount > 0 && s.current > 0) {
        // フリーズで途切れを埋めてストリークを維持し、今日の分を加算
        s.freezeCount -= 1;
        s.current += 1;
        result.usedFreeze = true;
      } else {
        s.current = 1;
        result.reset = true;
      }
    } else {
      // lastCompletedDate が未来日付（端末時刻の巻き戻し等）→ 今日を基準にリセット
      s.current = Math.max(1, s.current);
    }

    s.lastCompletedDate = today;
    result.changed = true;

    // 7日連続達成ごとにフリーズ +1（最大2）
    if (s.current > 0 && s.current % 7 === 0 && s.freezeCount < MAX_FREEZE) {
      s.freezeCount += 1;
      result.earnedFreeze = true;
    }
    return result;
  }

  /** 進捗を progress_backup.json としてダウンロード */
  function exportProgress(progress) {
    const json = JSON.stringify(progress, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'progress_backup.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /** File を読み込み・検証して LocalStorage に保存。検証済みの進捗を返す Promise */
  function importProgress(file) {
    return new Promise((resolve, reject) => {
      if (!file) return reject(codedError('noFile', 'ファイルが選択されていません。'));
      const reader = new FileReader();
      reader.onerror = () => reject(codedError('readFail', 'ファイルを読み込めませんでした。'));
      reader.onload = () => {
        let parsed;
        try {
          parsed = JSON.parse(reader.result);
        } catch (e) {
          return reject(codedError('notJson', 'JSON として解析できません。'));
        }
        try {
          const valid = validateProgress(parsed);
          if (!saveProgress(valid)) return reject(codedError('saveFail', 'LocalStorage へ保存できませんでした。'));
          resolve(valid);
        } catch (e) {
          e.code = 'invalid';
          reject(e);
        }
      };
      reader.readAsText(file);
    });
  }

  const Storage = {
    get STORAGE_KEY() {
      return STORAGE_KEY;
    },
    get SESSION_KEY() {
      return SESSION_KEY;
    },
    setUser,
    MAX_FREEZE,
    formatDate,
    parseDate,
    todayStr,
    addDays,
    setBackend,
    createDefaultProgress,
    validateProgress,
    loadProgress,
    saveProgress,
    saveSession,
    loadSession,
    clearSession,
    checkAndUpdateStreak,
    exportProgress,
    importProgress,
  };

  root.AppStorage = Storage;
  if (typeof module !== 'undefined' && module.exports) module.exports = Storage;
})(typeof window !== 'undefined' ? window : globalThis);
