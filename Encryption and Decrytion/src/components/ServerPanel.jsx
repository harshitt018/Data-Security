import { useEffect, useRef } from "react";

const STEPS = [
  {
    id: 1,
    key: "plain",
    doneType: "step-plain",
    icon: "○",
    title: "Plain Text Received",
    idle: "Awaiting input",
  },
  {
    id: 2,
    key: "encrypting",
    doneType: "step-plain",
    icon: "↻",
    title: "Encrypting",
    idle: "Encryption engine idle",
  },
  {
    id: 3,
    key: "cipher",
    doneType: "step-encrypted",
    icon: "▣",
    title: "Ciphertext Generated",
    idle: "No cipher produced yet",
  },
  {
    id: 4,
    key: "transmit",
    doneType: "step-transmit",
    icon: "→",
    title: "Transmitting",
    idle: "Channel inactive",
  },
  {
    id: 5,
    key: "decrypting",
    doneType: "step-plain",
    icon: "↻",
    title: "Decrypting",
    idle: "Decryption engine idle",
  },
  {
    id: 6,
    key: "decrypted",
    doneType: "step-decrypted",
    icon: "✓",
    title: "Message Delivered",
    idle: "No message delivered yet",
  },
];

function Dots() {
  return (
    <span className="processing-dots" style={{ marginLeft: "2px" }}>
      <span>.</span>
      <span>.</span>
      <span>.</span>
    </span>
  );
}

function TransmitAnim({ direction }) {
  const from = direction === "BtoA" ? "CLIENT_B" : "CLIENT_A";
  const to = direction === "BtoA" ? "CLIENT_A" : "CLIENT_B";
  return (
    <div className="transmit-arrow">
      <span
        style={{
          color: "var(--ink-3)",
          fontSize: "0.6rem",
          fontFamily: "var(--font-mono)",
        }}
      >
        {from}
      </span>
      <span className="arrow-segment">──</span>
      <span className="arrow-segment">──</span>
      <span className="arrow-segment">▶</span>
      <span
        style={{
          color: "var(--accent-blue)",
          fontSize: "0.6rem",
          fontFamily: "var(--font-mono)",
          fontWeight: 700,
        }}
      >
        SRV
      </span>
      <span className="arrow-segment">──</span>
      <span className="arrow-segment">──</span>
      <span className="arrow-segment">▶</span>
      <span
        style={{
          color: "var(--ink-3)",
          fontSize: "0.6rem",
          fontFamily: "var(--font-mono)",
        }}
      >
        {to}
      </span>
    </div>
  );
}

function Step({ meta, state, content, algoLabel, isReversible, direction }) {
  const cls = [
    "pipeline-step",
    `state-${state}`,
    state === "done" ? meta.doneType : "",
  ]
    .filter(Boolean)
    .join(" ");

  const titleColor = () => {
    if (state === "active") return "color-yellow";
    if (state === "done") {
      const map = {
        plain: "color-white",
        encrypting: "color-green",
        cipher: "color-green",
        transmit: "color-cyan",
        decrypting: "color-blue",
        decrypted: "color-blue",
      };
      return map[meta.key] || "color-dim";
    }
    return "color-dim";
  };

  const contentColor = () => {
    if (state !== "done") return "color-dim";
    const map = {
      plain: "color-white",
      cipher: "color-green",
      transmit: "color-cyan",
      decrypted: "color-blue",
    };
    return map[meta.key] || "color-dim";
  };

  return (
    <div className={cls}>
      <div className="step-number">
        STEP {meta.id} / {STEPS.length}
      </div>

      <div className={`step-title ${titleColor()}`}>
        <span>{meta.icon}</span>
        {meta.key === "transmit" && state === "done"
          ? `${direction === "BtoA" ? "B → Server → A" : "A → Server → B"}`
          : meta.title}
        {state === "active" && <Dots />}
      </div>

      <div className={`step-content ${contentColor()}`}>
        {state === "idle" && (
          <span
            style={{
              color: "var(--ink-3)",
              fontFamily: "var(--font-mono)",
              fontSize: "0.62rem",
            }}
          >
            {meta.idle}
          </span>
        )}

        {state === "active" && (
          <span
            style={{
              color: "var(--accent-amber)",
              opacity: 0.8,
              fontSize: "0.62rem",
              fontFamily: "var(--font-mono)",
            }}
          >
            Processing <Dots />
          </span>
        )}

        {state === "done" && (
          <>
            {meta.key === "transmit" && <TransmitAnim direction={direction} />}

            {meta.key === "encrypting" && (
              <span
                style={{
                  color: "var(--ink-3)",
                  fontSize: "0.62rem",
                  fontFamily: "var(--font-mono)",
                }}
              >
                Encryption complete
              </span>
            )}

            {meta.key === "decrypting" && (
              <span
                style={{
                  color: "var(--ink-3)",
                  fontSize: "0.62rem",
                  fontFamily: "var(--font-mono)",
                }}
              >
                Decryption complete
              </span>
            )}

            {meta.key === "cipher" && content && (
              <span className="cipher-text">{content}</span>
            )}

            {(meta.key === "plain" || meta.key === "decrypted") && content && (
              <span>{content}</span>
            )}

            {meta.key === "cipher" && algoLabel && (
              <div>
                <span className="algo-badge">
                  {isReversible ? "⇄" : "→"} {algoLabel}
                  {!isReversible && (
                    <span
                      style={{
                        color: "var(--accent-amber)",
                        marginLeft: "4px",
                      }}
                    >
                      (one-way)
                    </span>
                  )}
                </span>
              </div>
            )}

            {meta.key === "decrypted" && !isReversible && (
              <div
                style={{
                  marginTop: "4px",
                  fontSize: "0.58rem",
                  color: "var(--accent-amber)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.04em",
                }}
              >
                ! MD5 is one-way — original text not recoverable
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function ServerPanel({ pipelineState }) {
  const pipelineRef = useRef(null);

  const {
    activeStep = 0,
    plainText = "",
    cipherText = "",
    decryptedText = "",
    algoLabel = "",
    isReversible = true,
    hackerMode = false,
    totalMessages = 0,
    direction = "AtoB",
  } = pipelineState || {};

  const getState = (stepId) => {
    if (activeStep === 0) return "idle";
    if (activeStep > 6) return "done";
    if (stepId < activeStep) return "done";
    if (stepId === activeStep) return "active";
    return "idle";
  };

  const getContent = (key) => {
    switch (key) {
      case "plain":
        return plainText;
      case "cipher":
        return cipherText;
      case "decrypted":
        return decryptedText;
      default:
        return null;
    }
  };

  useEffect(() => {
    if (activeStep > 0 && pipelineRef.current) {
      const steps = pipelineRef.current.querySelectorAll(".pipeline-step");
      const idx = Math.min(activeStep - 1, steps.length - 1);
      steps[idx]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [activeStep]);

  const isIdle = activeStep === 0;
  const isComplete = activeStep > 6;

  // SVG lock icon
  const IconLock = () => (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0110 0v4" />
    </svg>
  );

  return (
    <div className="panel server-panel">
      {/* Header */}
      <div className="panel-header">
        <div>
          <div className="panel-title">Encryption Server</div>
          <div className="panel-subtitle">PIPELINE VISUALIZATION ENGINE</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
            gap: "4px",
          }}
        >
          <span className="panel-badge badge-server">
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "var(--accent-blue)",
                display: "inline-block",
              }}
            />
            ACTIVE
          </span>
          {totalMessages > 0 && (
            <span
              style={{
                fontSize: "0.54rem",
                color: "var(--ink-3)",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.06em",
              }}
            >
              MSG #{totalMessages}
            </span>
          )}
        </div>
      </div>

      {/* Hacker mode banner */}
      {hackerMode && (
        <div className="intercept-warning">
          <svg
            width="12"
            height="12"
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
          <span
            style={{
              fontFamily: "var(--font-sans)",
              fontWeight: 600,
              letterSpacing: "0.06em",
              fontSize: "0.58rem",
            }}
          >
            HACKER MODE — CHANNEL INTERCEPTED
          </span>
        </div>
      )}

      {/* Idle screen */}
      {isIdle ? (
        <div className="server-idle">
          <div className="idle-icon-wrap">
            <IconLock />
          </div>
          <div className="idle-title">Encryption Engine</div>
          <p className="idle-sub">
            Send a message from either client
            <br />
            to begin the pipeline
          </p>
          <div className="idle-steps">
            {STEPS.map((s) => (
              <div key={s.id} className="idle-step-row">
                <span className="idle-step-num">{s.id}</span>
                <span className="idle-step-line" />
                <span>
                  {s.icon} {s.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="pipeline" ref={pipelineRef}>
          {STEPS.map((meta) => (
            <Step
              key={meta.id}
              meta={meta}
              state={getState(meta.id)}
              content={
                getState(meta.id) === "done" ? getContent(meta.key) : null
              }
              algoLabel={algoLabel}
              isReversible={isReversible}
              direction={direction}
            />
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="server-footer">
        <div className="footer-pills">
          <span className="footer-pill">
            <span>TLS</span> 1.3
          </span>
          <span className="footer-pill">
            <span>PORT</span> 443
          </span>
          <span className="footer-pill">
            <span>ALGO</span> {algoLabel || "—"}
          </span>
        </div>
        <span className={isComplete ? "footer-ok" : isIdle ? "" : "footer-run"}>
          {isIdle
            ? "IDLE"
            : isComplete
              ? "● COMPLETE"
              : `● STEP ${activeStep}/6`}
        </span>
      </div>
    </div>
  );
}
