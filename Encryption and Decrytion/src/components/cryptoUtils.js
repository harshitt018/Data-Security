import CryptoJS from "crypto-js";

// ─────────────────────────────────────────
// 1. CAESAR CIPHER (reversible)
// ─────────────────────────────────────────
export function caesarEncrypt(text, shift = 3) {
  return text
    .split("")
    .map((char) => {
      if (char.match(/[a-zA-Z]/)) {
        const base = char === char.toUpperCase() ? 65 : 97;
        return String.fromCharCode(
          ((((char.charCodeAt(0) - base + shift) % 26) + 26) % 26) + base,
        );
      }
      if (char.match(/[0-9]/)) {
        return String.fromCharCode(
          ((((char.charCodeAt(0) - 48 + shift) % 10) + 10) % 10) + 48,
        );
      }
      return char;
    })
    .join("");
}

export function caesarDecrypt(text, shift = 3) {
  return caesarEncrypt(text, -shift);
}

// ─────────────────────────────────────────
// 2. AES-256 (was mislabelled "Blowfish" — now correct)
// crypto-js uses AES-256 when a passphrase string is passed
// ─────────────────────────────────────────
export function aesEncrypt(text, key = "SecureKey123") {
  return CryptoJS.AES.encrypt(text, key).toString();
}

export function aesDecrypt(cipherText, key = "SecureKey123") {
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, key);
    return bytes.toString(CryptoJS.enc.Utf8) || "[Decryption Failed]";
  } catch {
    return "[Decryption Failed]";
  }
}

// ─────────────────────────────────────────
// 3. TRIPLE DES / 3DES (reversible)
// Applies DES three times — stronger than DES, weaker than AES
// ─────────────────────────────────────────
export function tripleDesEncrypt(text, key = "SecureKey123") {
  return CryptoJS.TripleDES.encrypt(text, key).toString();
}

export function tripleDesDecrypt(cipherText, key = "SecureKey123") {
  try {
    const bytes = CryptoJS.TripleDES.decrypt(cipherText, key);
    return bytes.toString(CryptoJS.enc.Utf8) || "[Decryption Failed]";
  } catch {
    return "[Decryption Failed]";
  }
}

// ─────────────────────────────────────────
// 4. RABBIT STREAM CIPHER (reversible)
// High-performance stream cipher, eSTREAM finalist
// Produces very compact ciphertext
// ─────────────────────────────────────────
export function rabbitEncrypt(text, key = "SecureKey123") {
  return CryptoJS.Rabbit.encrypt(text, key).toString();
}

export function rabbitDecrypt(cipherText, key = "SecureKey123") {
  try {
    const bytes = CryptoJS.Rabbit.decrypt(cipherText, key);
    return bytes.toString(CryptoJS.enc.Utf8) || "[Decryption Failed]";
  } catch {
    return "[Decryption Failed]";
  }
}

// ─────────────────────────────────────────
// 5. MD5 HASH (one-way — no decryption)
// ─────────────────────────────────────────
export function md5Hash(text) {
  return CryptoJS.MD5(text).toString();
}

// ─────────────────────────────────────────
// 6. SHA-256 HASH (one-way — stronger than MD5)
// ─────────────────────────────────────────
export function sha256Hash(text) {
  return CryptoJS.SHA256(text).toString();
}

// ─────────────────────────────────────────
// UNIFIED API — used by App.jsx
// ─────────────────────────────────────────

export function encryptMessage(
  text,
  algorithm,
  key = "SecureKey123",
  shift = 3,
) {
  switch (algorithm) {
    case "caesar":
      return {
        cipher: caesarEncrypt(text, shift),
        reversible: true,
        label: "Caesar Cipher",
      };
    case "aes":
      return {
        cipher: aesEncrypt(text, key),
        reversible: true,
        label: "AES-256",
      };
    case "tripledes":
      return {
        cipher: tripleDesEncrypt(text, key),
        reversible: true,
        label: "3DES",
      };
    case "rabbit":
      return {
        cipher: rabbitEncrypt(text, key),
        reversible: true,
        label: "Rabbit",
      };
    case "md5":
      return {
        cipher: md5Hash(text),
        reversible: false,
        label: "MD5 Hash",
      };
    case "sha256":
      return {
        cipher: sha256Hash(text),
        reversible: false,
        label: "SHA-256",
      };
    default:
      return { cipher: text, reversible: true, label: "None" };
  }
}

export function decryptMessage(
  cipherText,
  algorithm,
  key = "SecureKey123",
  shift = 3,
) {
  switch (algorithm) {
    case "caesar":
      return caesarDecrypt(cipherText, shift);
    case "aes":
      return aesDecrypt(cipherText, key);
    case "tripledes":
      return tripleDesDecrypt(cipherText, key);
    case "rabbit":
      return rabbitDecrypt(cipherText, key);
    case "md5":
      return "[MD5 is one-way — cannot be decrypted]";
    case "sha256":
      return "[SHA-256 is one-way — cannot be decrypted]";
    default:
      return cipherText;
  }
}
