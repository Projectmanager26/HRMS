/* =====================================================================
   NEXORA HRMS — GOVERNMENT-GRADE SECURITY & CRYPTOGRAPHY ENGINE
   Web Crypto API: SHA-256 Salted Hashing, AES-256-GCM Vault, Hash-Chained Audit
   ===================================================================== */
window.NexoraSecurity = (function () {
  const MASTER_KEY_STORAGE = 'nexora_sec_mk_v2';

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function toHex(buffer) {
    return Array.from(new Uint8Array(buffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  function fromBase64(b64) {
    const bin = atob(b64);
    const arr = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return arr;
  }

  function toBase64(bytes) {
    let bin = '';
    const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
    return btoa(bin);
  }

  function randomHex(byteLen = 16) {
    const buf = new Uint8Array(byteLen);
    crypto.getRandomValues(buf);
    return toHex(buf);
  }

  async function sha256(text) {
    const enc = new TextEncoder().encode(String(text));
    const hash = await crypto.subtle.digest('SHA-256', enc);
    return toHex(hash);
  }

  async function hashPassword(password, salt) {
    const s = salt || randomHex(16);
    // Multi-round salted SHA-256 derivation
    let derived = await sha256(s + '::' + password + '::nexora_gov_v2');
    for (let i = 0; i < 4; i++) {
      derived = await sha256(derived + '::' + s);
    }
    return { hash: derived, salt: s };
  }

  async function verifyPassword(password, expectedHash, salt) {
    const { hash } = await hashPassword(password, salt);
    return hash === expectedHash;
  }

  async function getVaultKey() {
    let rawB64 = localStorage.getItem(MASTER_KEY_STORAGE);
    if (!rawB64) {
      const raw = new Uint8Array(32);
      crypto.getRandomValues(raw);
      rawB64 = toBase64(raw);
      localStorage.setItem(MASTER_KEY_STORAGE, rawB64);
    }
    return crypto.subtle.importKey(
      'raw',
      fromBase64(rawB64),
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  }

  async function encryptSecret(plainText) {
    const key = await getVaultKey();
    const iv = new Uint8Array(12);
    crypto.getRandomValues(iv);
    const encoded = new TextEncoder().encode(String(plainText));
    const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, encoded);
    return {
      cipher: toBase64(cipher),
      iv: toBase64(iv)
    };
  }

  async function decryptSecret(cipherB64, ivB64) {
    try {
      const key = await getVaultKey();
      const plainBuf = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: fromBase64(ivB64) },
        key,
        fromBase64(cipherB64)
      );
      return new TextDecoder().decode(plainBuf);
    } catch (e) {
      return '[Decryption Error]';
    }
  }

  function generateOTP() {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return String(100000 + (arr[0] % 900000));
  }

  // Immutable SHA-256 Hash-Chained Audit Log entry generator
  async function createAuditEntry(prevHash, actorName, action, target, severity = 'INFO') {
    const timestamp = new Date().toISOString();
    const prev = prevHash || 'GENESIS_00000000000000000000000000000000';
    const payload = `${prev}|${timestamp}|${actorName}|${action}|${target || ''}|${severity}`;
    const entryHash = await sha256(payload);
    return {
      id: 'AUD-' + randomHex(4).toUpperCase(),
      timestamp,
      actorName,
      action,
      target: target || 'System',
      severity,
      prevHash: prev,
      entryHash
    };
  }

  async function verifyAuditChain(logs) {
    if (!logs || !logs.length) return { valid: true, checked: 0 };
    // Logs stored newest-first or oldest-first; verify in chronological order
    const ordered = [...logs].sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    for (let i = 0; i < ordered.length; i++) {
      const item = ordered[i];
      const expectedPrev = i === 0 ? 'GENESIS_00000000000000000000000000000000' : ordered[i - 1].entryHash;
      if (item.prevHash !== expectedPrev) {
        return { valid: false, brokenAt: item.id, checked: i + 1 };
      }
      const payload = `${item.prevHash}|${item.timestamp}|${item.actorName}|${item.action}|${item.target || ''}|${item.severity}`;
      const recomputed = await sha256(payload);
      if (recomputed !== item.entryHash) {
        return { valid: false, brokenAt: item.id, checked: i + 1 };
      }
    }
    return { valid: true, checked: ordered.length };
  }

  return {
    escapeHtml,
    randomHex,
    sha256,
    hashPassword,
    verifyPassword,
    encryptSecret,
    decryptSecret,
    generateOTP,
    createAuditEntry,
    verifyAuditChain
  };
})();
