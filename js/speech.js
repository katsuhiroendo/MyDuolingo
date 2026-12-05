/**
 * speech.js — Web Speech API ラッパー（音声合成・音声認識）
 */
(function (root) {
  'use strict';

  const synth = root.speechSynthesis || null;
  const Recognition = root.SpeechRecognition || root.webkitSpeechRecognition || null;
  let jaVoice = null;
  let activeRecognition = null;

  function pickVoice() {
    if (!synth) return;
    const voices = synth.getVoices();
    jaVoice =
      voices.find((v) => v.lang === 'ja-JP' && /Google|Kyoko|O-ren|Natural/i.test(v.name)) ||
      voices.find((v) => v.lang === 'ja-JP') ||
      voices.find((v) => /^ja/i.test(v.lang)) ||
      null;
  }
  if (synth) {
    pickVoice();
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', pickVoice);
  }

  function isTtsSupported() {
    return !!(synth && root.SpeechSynthesisUtterance);
  }

  function isRecognitionSupported() {
    return !!Recognition;
  }

  /** レベル別の読み上げ速度 */
  function rateForLevel(level) {
    return level === 'N5' || level === 'N4' ? 0.85 : 1.0;
  }

  /**
   * 日本語で読み上げ
   * @returns {boolean} 再生を開始できたか
   */
  function speak(text, level = 'N5', { onStart, onEnd } = {}) {
    if (!isTtsSupported() || !text) return false;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    u.rate = rateForLevel(level);
    if (jaVoice) u.voice = jaVoice;
    u.onstart = () => onStart && onStart();
    u.onend = u.onerror = () => onEnd && onEnd();
    synth.speak(u);
    return true;
  }

  /** 比較用の正規化：NFKC・空白/記号除去・カタカナ→ひらがな */
  function normalize(str) {
    return String(str || '')
      .normalize('NFKC')
      .replace(/\{([^{}|]+)\|([^{}|]+)\}/g, '$1')
      .replace(/[\s　、。，．,.!?！？「」『』（）()・…〜~＿_-]/g, '')
      .replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
      .toLowerCase();
  }

  /** 認識結果が問題の答えと一致するか */
  function isMatch(transcript, q) {
    const t = normalize(transcript);
    if (!t) return false;
    const targets = [q.target, q.reading].concat(q.alternatives || []).map(normalize).filter(Boolean);
    if (targets.includes(t)) return true;
    // 文全体を発話した場合
    if (q.audioText && normalize(q.audioText) === t) return true;
    // 2文字以上の答えなら、発話中に含まれていれば一致とみなす
    return targets.some((x) => x.length >= 2 && t.includes(x));
  }

  /**
   * 音声を1回聞き取り、答えと照合する
   * @returns {Promise<{matched:boolean, transcript:string}>}
   */
  /** 画面で翻訳するためのコード付きエラー */
  function coded(code, message) {
    const e = new Error(message);
    e.code = code;
    return e;
  }

  function listenAndCheck(q) {
    return new Promise((resolve, reject) => {
      if (!Recognition) return reject(coded('noRecognition', 'このブラウザは音声認識に対応していません。'));
      stopListening();
      const rec = new Recognition();
      activeRecognition = rec;
      rec.lang = 'ja-JP';
      rec.interimResults = false;
      rec.maxAlternatives = 5;
      rec.continuous = false;

      let settled = false;
      rec.onresult = (e) => {
        const alts = Array.from(e.results[0] || []).map((a) => a.transcript);
        const hit = alts.find((a) => isMatch(a, q));
        settled = true;
        resolve({ matched: !!hit, transcript: hit || alts[0] || '' });
      };
      rec.onerror = (e) => {
        if (settled) return;
        settled = true;
        const messages = {
          'not-allowed': 'マイクの使用が許可されていません。',
          'no-speech': '声が聞こえませんでした。',
          'audio-capture': 'マイクが見つかりません。',
          network: '音声認識サービスに接続できません。',
          aborted: '聞き取りを中止しました。',
        };
        const err = coded(messages[e.error] ? e.error : 'recognition', messages[e.error] || `音声認識エラー: ${e.error}`);
        err.detail = e.error;
        reject(err);
      };
      rec.onend = () => {
        activeRecognition = null;
        if (!settled) {
          settled = true;
          resolve({ matched: false, transcript: '' });
        }
      };
      try {
        rec.start();
      } catch (err) {
        settled = true;
        reject(err);
      }
    });
  }

  function stopListening() {
    if (activeRecognition) {
      try {
        activeRecognition.abort();
      } catch (_) {
        /* noop */
      }
      activeRecognition = null;
    }
  }

  root.Speech = {
    isTtsSupported,
    isRecognitionSupported,
    rateForLevel,
    speak,
    normalize,
    isMatch,
    listenAndCheck,
    stopListening,
  };
})(window);
