/**
 * bgm.js — 画面ごとの BGM（クロスフェード・ミュート保存・読み上げ時の音量ダウン）
 *
 * ブラウザの自動再生制限のため、最初のタップ／キー入力まで再生は保留されます。
 */
(function (root) {
  'use strict';

  const MUTE_KEY = 'jp_bgm_muted';
  const BASE_VOLUME = 0.35;
  const DUCK_VOLUME = 0.08; // 読み上げ中
  const FADE_MS = 600;

  const TRACKS = {
    home: { src: 'BGM/Shiba Study Stroll.mp3', loop: true },
    lesson: { src: 'BGM/Puzzle Pond.mp3', loop: true },
    complete: { src: 'BGM/Quest Complete Fanfare.mp3', loop: false },
  };

  const players = {};
  let currentName = null; // 再生中（または再生したい）トラック
  let unlocked = false;
  let muted = readMuted();
  let duckLevel = 1; // 1 = 通常, DUCK_VOLUME/BASE_VOLUME = 読み上げ中, 0 = 音声認識中
  const listeners = new Set();

  function readMuted() {
    try {
      return localStorage.getItem(MUTE_KEY) === '1';
    } catch (_) {
      return false;
    }
  }

  function player(name) {
    if (!players[name]) {
      const t = TRACKS[name];
      const a = new Audio(encodeURI(t.src));
      a.loop = t.loop;
      a.preload = 'auto';
      a.volume = 0;
      a._fade = null;
      a._done = false;
      a.addEventListener('ended', () => {
        a._done = true;
      });
      players[name] = a;
    }
    return players[name];
  }

  function targetVolume() {
    return muted ? 0 : BASE_VOLUME * duckLevel;
  }

  /** 音量をなめらかに変更し、0 になったら一時停止 */
  function fadeTo(a, to, ms = FADE_MS, { pauseAtZero = false, rewind = false } = {}) {
    cancelAnimationFrame(a._fade);
    const from = a.volume;
    const start = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - start) / ms);
      a.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) {
        a._fade = requestAnimationFrame(step);
      } else if (pauseAtZero && to === 0) {
        a.pause();
        if (rewind) a.currentTime = 0;
      }
    };
    a._fade = requestAnimationFrame(step);
  }

  function startCurrent({ restart = false } = {}) {
    if (!currentName || !unlocked || muted || document.hidden) return;
    const a = player(currentName);
    if (restart) {
      a.currentTime = 0;
      a._done = false;
    }
    if (a._done) return; // 一度きりの曲は再生済みなら鳴らさない
    if (a.paused) {
      a.volume = 0;
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch((e) => console.warn('BGM を再生できません:', e.message));
      }
    }
    fadeTo(a, targetVolume());
  }

  /**
   * 画面に合わせてトラックを切り替える
   * @param {'home'|'lesson'|'complete'|null} name
   * @param {{restart?:boolean}} opts 同じ曲でも頭から再生する場合 restart
   */
  function play(name, opts = {}) {
    if (name && !TRACKS[name]) return;
    const prev = currentName;
    if (prev && prev !== name && players[prev]) {
      // ループ曲は位置を保ち、ファンファーレは次回頭から
      fadeTo(players[prev], 0, FADE_MS, { pauseAtZero: true, rewind: !TRACKS[prev].loop });
    }
    currentName = name;
    if (!name) return;
    startCurrent({ restart: opts.restart || (prev !== name && !TRACKS[name].loop) });
  }

  function stop() {
    play(null);
  }

  function setMuted(value) {
    muted = !!value;
    try {
      localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
    } catch (_) {
      /* 保存できなくても動作は継続 */
    }
    if (muted) {
      Object.values(players).forEach((a) => fadeTo(a, 0, 250, { pauseAtZero: true }));
    } else {
      startCurrent();
    }
    listeners.forEach((fn) => fn(muted));
  }

  function toggleMuted() {
    setMuted(!muted);
    return muted;
  }

  function isMuted() {
    return muted;
  }

  /** 読み上げ中は小さく、音声認識中は無音にする */
  function duck(mode) {
    duckLevel = mode === 'speech' ? DUCK_VOLUME / BASE_VOLUME : mode === 'silent' ? 0 : 1;
    if (currentName && players[currentName] && !players[currentName].paused) {
      fadeTo(players[currentName], targetVolume(), 250);
    }
  }

  function onMuteChange(fn) {
    listeners.add(fn);
    fn(muted);
  }

  /** 最初のユーザー操作で再生を解禁 */
  function unlock() {
    if (unlocked) return;
    unlocked = true;
    ['pointerdown', 'keydown', 'touchend'].forEach((ev) => document.removeEventListener(ev, unlock, true));
    startCurrent();
  }
  ['pointerdown', 'keydown', 'touchend'].forEach((ev) => document.addEventListener(ev, unlock, true));

  // タブを離れたら止め、戻ったら再開
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      Object.values(players).forEach((a) => a.pause());
    } else {
      startCurrent();
    }
  });

  root.BGM = {
    TRACKS,
    play,
    stop,
    setMuted,
    toggleMuted,
    isMuted,
    duck,
    onMuteChange,
    get current() {
      return currentName;
    },
    get unlocked() {
      return unlocked;
    },
    _players: players,
  };
})(window);
