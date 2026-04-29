import { useState } from "react";

const ALGORITHMS = [
  {
    value: "caesar",
    label: "Caesar Cipher",
    icon: "⇄",
    hasShift: true,
    hasKey: false,
    oneWay: false,
  },
  {
    value: "aes",
    label: "AES-256",
    icon: "⇄",
    hasShift: false,
    hasKey: true,
    oneWay: false,
  },
  {
    value: "tripledes",
    label: "Triple DES",
    icon: "⇄",
    hasShift: false,
    hasKey: true,
    oneWay: false,
  },
  {
    value: "rabbit",
    label: "Rabbit",
    icon: "⇄",
    hasShift: false,
    hasKey: true,
    oneWay: false,
  },
  {
    value: "md5",
    label: "MD5 Hash",
    icon: "→",
    hasShift: false,
    hasKey: false,
    oneWay: true,
  },
  {
    value: "sha256",
    label: "SHA-256",
    icon: "→",
    hasShift: false,
    hasKey: false,
    oneWay: true,
  },
];

const IconEye = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const IconEyeOff = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
);

const IconShield = () => (
  <svg
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const IconAlert = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const IconSettings = () => (
  <svg
    width="11"
    height="11"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
);

export default function SettingsBar({
  algorithm,
  onAlgoChange,
  shift,
  onShiftChange,
  blowfishKey,
  onKeyChange,
  hackerMode,
  onHackerToggle,
}) {
  const [showKey, setShowKey] = useState(false);

  // ← single source of truth — drives all conditional rendering below
  const currentAlgo = ALGORITHMS.find((a) => a.value === algorithm);

  return (
    <div className="settings-bar">
      {/* Label */}
      <span
        className="settings-label"
        style={{ display: "flex", alignItems: "center", gap: "5px" }}
      >
        <IconSettings /> CONFIG
      </span>
      <div className="settings-divider" />

      {/* Algorithm Selector */}
      <div className="settings-group">
        <label>ALGO:</label>
        <select
          className="cyber-select"
          value={algorithm}
          onChange={(e) => onAlgoChange(e.target.value)}
        >
          {ALGORITHMS.map((a) => (
            <option key={a.value} value={a.value}>
              {a.icon} {a.label}
            </option>
          ))}
        </select>
      </div>

      <div className="settings-divider" />

      {/* Caesar Shift — only when hasShift is true */}
      {currentAlgo.hasShift && (
        <>
          <div className="settings-group">
            <label>SHIFT:</label>
            <input
              className="cyber-input"
              type="number"
              min={1}
              max={25}
              value={shift}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (!isNaN(val) && val >= 1 && val <= 25) onShiftChange(val);
              }}
              style={{ width: "60px" }}
              title="Caesar shift value (1–25)"
            />
          </div>
          <div className="settings-divider" />
        </>
      )}

      {/* Key Input — covers AES, Triple DES, Rabbit */}
      {currentAlgo.hasKey && (
        <>
          <div className="settings-group">
            <label>KEY:</label>
            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
              <input
                className="cyber-input wide"
                type={showKey ? "text" : "password"}
                value={blowfishKey}
                onChange={(e) => onKeyChange(e.target.value)}
                placeholder="Enter key..."
                autoComplete="off"
                spellCheck={false}
              />
              <button
                className="cyber-btn"
                onClick={() => setShowKey((v) => !v)}
                title={showKey ? "Hide key" : "Show key"}
                style={{
                  padding: "5px 10px",
                  fontSize: "0.65rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                {showKey ? (
                  <>
                    <IconEyeOff /> HIDE
                  </>
                ) : (
                  <>
                    <IconEye /> SHOW
                  </>
                )}
              </button>
            </div>
          </div>
          <div className="settings-divider" />
        </>
      )}

      {/* One-Way Hash Warning — covers MD5 and SHA-256 */}
      {currentAlgo.oneWay && (
        <>
          <div
            style={{
              fontSize: "0.62rem",
              color: "var(--accent-amber)",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.06em",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              padding: "3px 8px",
              border: "1px solid rgba(217,119,6,0.25)",
              borderRadius: "var(--r-sm)",
              background: "var(--accent-amber-lt)",
            }}
          >
            <IconAlert /> ONE-WAY HASH — NO DECRYPTION
          </div>
          <div className="settings-divider" />
        </>
      )}

      {/* Current Algo Pill */}
      <div
        style={{
          fontSize: "0.6rem",
          fontFamily: "var(--font-mono)",
          color: "var(--ink-2)",
          letterSpacing: "0.06em",
          display: "flex",
          alignItems: "center",
          gap: "5px",
        }}
      >
        <span style={{ color: "var(--accent-blue)" }}>{currentAlgo?.icon}</span>
        <span>{currentAlgo?.label}</span>
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Hacker Mode Toggle */}
      <button
        className={`cyber-btn ${hackerMode ? "active" : ""}`}
        onClick={onHackerToggle}
        title="Toggle Hacker Mode"
        style={{ display: "flex", alignItems: "center", gap: "6px" }}
      >
        <IconShield />
        {hackerMode ? "HACKER: ON" : "HACKER MODE"}
      </button>
    </div>
  );
}
