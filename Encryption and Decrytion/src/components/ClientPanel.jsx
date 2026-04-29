import { useState, useRef, useEffect } from "react";

function getTime() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

// SVG Icons — no emojis
const IconSend = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </svg>
);

const IconRadio = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="2" />
    <path d="M16.24 7.76a6 6 0 010 8.49" />
    <path d="M7.76 7.76a6 6 0 000 8.49" />
    <path d="M20.49 3.51a12 12 0 010 16.98" />
    <path d="M3.51 3.51a12 12 0 000 16.98" />
  </svg>
);

const IconMonitor = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="3" width="20" height="14" rx="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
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

function MessageBubble({ msg }) {
  return (
    <div className={`message-bubble ${msg.type}`}>
      <div>{msg.text}</div>
      <div className="message-meta">
        <span>{msg.time}</span>
        {msg.label && <span className="message-tag">{msg.label}</span>}
        {msg.type === "intercepted" && (
          <span className="message-tag" style={{ color: "var(--accent-red)" }}>
            <IconAlert /> INTERCEPTED
          </span>
        )}
      </div>
    </div>
  );
}

export default function ClientPanel({
  clientId,
  messages,
  onSend,
  isSending,
  hackerMode,
  interceptedMsg,
}) {
  const [inputVal, setInputVal] = useState("");
  const bottomRef = useRef(null);
  const isA = clientId === "A";
  const canSend = !!onSend; // both A and B can send now

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, interceptedMsg]);

  const handleSend = () => {
    const t = inputVal.trim();
    if (!t || isSending || !canSend) return;
    onSend(t);
    setInputVal("");
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="panel">
      {/* Header */}
      <div className="panel-header">
        <div>
          <div className="panel-title">{isA ? "Client A" : "Client B"}</div>
          <div className="panel-subtitle">
            {isA ? "SENDER NODE" : "RECEIVER NODE"}
          </div>
        </div>
        <span className="panel-badge badge-online">
          <span className="status-dot" />
          ONLINE
        </span>
      </div>

      {/* Messages */}
      <div className="panel-body">
        <div className="message-list">
          {messages.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">
                {isA ? <IconMonitor /> : <IconRadio />}
              </div>
              <p>
                {isA
                  ? "Type a message below\nto begin transmission"
                  : "Awaiting incoming\ntransmission..."}
              </p>
            </div>
          )}
          {messages.map((m) => (
            <MessageBubble key={m.id} msg={m} />
          ))}

          {/* Hacker intercept bubble — Client B only */}
          {!isA && hackerMode && interceptedMsg && (
            <div className="message-bubble intercepted">
              <div
                style={{
                  fontSize: "0.57rem",
                  color: "var(--accent-red)",
                  marginBottom: "5px",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.05em",
                  fontWeight: 600,
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                }}
              >
                <IconAlert /> INTERCEPTED CIPHERTEXT
              </div>
              <div style={{ wordBreak: "break-all", fontSize: "0.65rem" }}>
                {interceptedMsg}
              </div>
              <div className="message-meta">
                <span>{getTime()}</span>
                <span
                  className="message-tag"
                  style={{ color: "var(--accent-red)" }}
                >
                  RAW CIPHER
                </span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input — BOTH A and B can send */}
      {canSend && (
        <div className="client-input-area">
          <input
            className="client-text-input"
            type="text"
            placeholder={
              isA ? "Message to Client B..." : "Reply to Client A..."
            }
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKey}
            disabled={isSending}
            maxLength={200}
          />
          <button
            className="send-btn"
            onClick={handleSend}
            disabled={isSending || !inputVal.trim()}
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
          >
            {isSending ? (
              <span className="processing-dots">
                <span>.</span>
                <span>.</span>
                <span>.</span>
              </span>
            ) : (
              <>
                <IconSend /> Send
              </>
            )}
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="client-footer">
        <span
          className="footer-dot"
          style={{
            background: isSending
              ? "var(--accent-amber)"
              : "var(--accent-green)",
          }}
        />
        {isSending
          ? isA
            ? "Transmitting..."
            : "Receiving transmission..."
          : isA
            ? "Ready to send"
            : "Listening · Port 443"}
      </div>
    </div>
  );
}
