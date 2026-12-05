/**
 * jls-gate.js — JLS（Japanese Learning Studio）から起動したときだけ使えるようにする
 * JLS の他のゲーム（ひらがなクロス・KOTO QUEST など）と同じ方式:
 *   JLS の API が HMAC-SHA256 で署名した24時間有効のチケットを ?ticket= で渡し、
 *   このページがブラウザで同じ鍵を使って確かめる。鍵はブラウザに配られるので本当の秘密ではない。
 * 確かめたセッションはタブ（sessionStorage）に保存し、URL からチケットを消す。
 */
(function (root) {
  'use strict';

  const AUD = 'nihongo-step';
  const SHARED_SECRET = 'jls-nihongo-step-sso-secret-202612';
  const SESSION_KEY = 'nihongo-step-jls-session';
  const JLS_URL = 'https://jls-prod.xendouk.workers.dev';

  function parseBase64Url(str) {
    try {
      let b64 = str.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      return bytes;
    } catch (_) {
      return null;
    }
  }

  function isValidPayload(p) {
    const now = Math.floor(Date.now() / 1000);
    return (
      p &&
      p.aud === AUD &&
      typeof p.uid === 'string' &&
      p.uid.length > 0 &&
      typeof p.exp === 'number' &&
      p.exp >= now - 60 &&
      (p.role === 'student' || p.role === 'teacher')
    );
  }

  async function verifyTicket(ticket) {
    try {
      if (!ticket || typeof ticket !== 'string' || !root.crypto || !root.crypto.subtle) return null;
      const parts = ticket.split('.');
      if (parts.length !== 2) return null;
      const [payloadB64, sigB64] = parts;
      const sig = parseBase64Url(sigB64);
      const payloadBytes = parseBase64Url(payloadB64);
      if (!sig || !payloadBytes) return null;
      const enc = new TextEncoder();
      const key = await crypto.subtle.importKey('raw', enc.encode(SHARED_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
      if (!(await crypto.subtle.verify('HMAC', key, sig, enc.encode(payloadB64)))) return null;
      const payload = JSON.parse(new TextDecoder().decode(payloadBytes));
      return isValidPayload(payload) ? payload : null;
    } catch (_) {
      return null;
    }
  }

  async function resolveSession() {
    const params = new URLSearchParams(location.search);
    const ticket = params.get('ticket');
    if (ticket) {
      const session = await verifyTicket(ticket);
      // 正しくても正しくなくても URL からチケットを消す（履歴・共有に残さない）
      params.delete('ticket');
      const q = params.toString();
      history.replaceState(null, document.title, location.pathname + (q ? `?${q}` : '') + location.hash);
      if (session) {
        try {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
        } catch (_) {
          /* 保存できなくても今回は有効 */
        }
        return session;
      }
    }
    try {
      const stored = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
      if (isValidPayload(stored)) return stored;
      sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {
      /* noop */
    }
    return null;
  }

  /** ゲートを表示（アプリ本体は隠したまま） */
  function showGate() {
    const gate = document.getElementById('jls-auth-gate');
    if (gate) {
      gate.hidden = false;
      const link = gate.querySelector('a');
      if (link) link.href = JLS_URL;
    }
  }

  root.JLSGate = {
    AUD,
    JLS_URL,
    verifyTicket,
    showGate,
    ready: resolveSession(),
  };
})(window);
