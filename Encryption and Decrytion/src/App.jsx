import { useState, useCallback, useRef } from "react";
import { encryptMessage, decryptMessage } from "./components/cryptoUtils";
import ClientPanel from "./components/ClientPanel";
import ServerPanel from "./components/ServerPanel";
import SettingsBar from "./components/SettingsBar";
import "./index.css";

let msgIdCounter = 0;
const newId = () => `msg_${++msgIdCounter}_${Date.now()}`;

function getTime() {
  return new Date().toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

const IDLE_PIPELINE = {
  activeStep: 0,
  plainText: "",
  cipherText: "",
  decryptedText: "",
  algoLabel: "",
  isReversible: true,
  totalMessages: 0,
};

export default function App() {
  const [algorithm, setAlgorithm] = useState("caesar");
  const [shift, setShift] = useState(3);
  const [blowfishKey, setBlowfishKey] = useState("SecureKey123");
  const [hackerMode, setHackerMode] = useState(false);

  const [clientAMessages, setClientAMessages] = useState([]);
  const [clientBMessages, setClientBMessages] = useState([]);
  const [interceptedMsg, setInterceptedMsg] = useState("");

  const [pipelineState, setPipelineState] = useState(IDLE_PIPELINE);
  const [isSending, setIsSending] = useState(false);
  // Track direction: 'AtoB' | 'BtoA'
  const [direction, setDirection] = useState("AtoB");

  const totalMsgRef = useRef(0);

  // ── Generic pipeline — works both directions ──
  const runPipeline = useCallback(
    async (plainText, from) => {
      setIsSending(true);
      setDirection(from === "A" ? "AtoB" : "BtoA");
      totalMsgRef.current += 1;
      const msgCount = totalMsgRef.current;

      const { cipher, reversible, label } = encryptMessage(
        plainText,
        algorithm,
        blowfishKey,
        shift,
      );
      const decrypted = decryptMessage(cipher, algorithm, blowfishKey, shift);

      const base = {
        plainText,
        cipherText: cipher,
        decryptedText: decrypted,
        algoLabel: label,
        isReversible: reversible,
        hackerMode,
        totalMessages: msgCount,
        direction: from === "A" ? "AtoB" : "BtoA",
      };

      setPipelineState({ ...base, activeStep: 1 });
      await sleep(1000);
      setPipelineState({ ...base, activeStep: 2 });
      await sleep(1400);
      setPipelineState({ ...base, activeStep: 3 });
      setInterceptedMsg(hackerMode ? cipher : "");
      await sleep(1200);
      setPipelineState({ ...base, activeStep: 4 });
      await sleep(1400);
      setPipelineState({ ...base, activeStep: 5 });
      await sleep(1200);
      setPipelineState({ ...base, activeStep: 6 });
      await sleep(1200);
      setPipelineState({ ...base, activeStep: 7 });

      // Deliver to the OTHER client
      const msgObj = {
        id: newId(),
        text: decrypted,
        type: "received",
        time: getTime(),
        label: reversible ? label : `${label} (hash)`,
      };

      if (from === "A") {
        setClientBMessages((prev) => [...prev, msgObj]);
      } else {
        setClientAMessages((prev) => [...prev, msgObj]);
      }

      await sleep(400);
      setIsSending(false);
    },
    [algorithm, blowfishKey, shift, hackerMode],
  );

  // ── Send from A ──
  const handleSendFromA = useCallback(
    (text) => {
      if (!text.trim() || isSending) return;
      setClientAMessages((prev) => [
        ...prev,
        {
          id: newId(),
          text: text.trim(),
          type: "sent",
          time: getTime(),
          label: algorithm.toUpperCase(),
        },
      ]);
      setInterceptedMsg("");
      runPipeline(text.trim(), "A");
    },
    [isSending, algorithm, runPipeline],
  );

  // ── Send from B ──
  const handleSendFromB = useCallback(
    (text) => {
      if (!text.trim() || isSending) return;
      setClientBMessages((prev) => [
        ...prev,
        {
          id: newId(),
          text: text.trim(),
          type: "sent",
          time: getTime(),
          label: algorithm.toUpperCase(),
        },
      ]);
      setInterceptedMsg("");
      runPipeline(text.trim(), "B");
    },
    [isSending, algorithm, runPipeline],
  );

  const handleAlgoChange = (val) => {
    setAlgorithm(val);
    setClientAMessages([]);
    setClientBMessages([]);
    setInterceptedMsg("");
    setPipelineState(IDLE_PIPELINE);
    setIsSending(false);
    totalMsgRef.current = 0;
  };

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <div>
          <h1>Secure Chat Visualization</h1>
          <p className="subtitle">
            End-to-End Encryption Pipeline · Real-Time Simulation ·
            Cybersecurity Demo
          </p>
        </div>
        <div className="header-status">
          <span className="status-dot" />
          SYSTEM ONLINE
        </div>
      </header>

      <SettingsBar
        algorithm={algorithm}
        onAlgoChange={handleAlgoChange}
        shift={shift}
        onShiftChange={setShift}
        blowfishKey={blowfishKey}
        onKeyChange={setBlowfishKey}
        hackerMode={hackerMode}
        onHackerToggle={() => setHackerMode((v) => !v)}
      />

      <div className="panels-container">
        <ClientPanel
          clientId="A"
          messages={clientAMessages}
          onSend={handleSendFromA}
          isSending={isSending}
          hackerMode={hackerMode}
          interceptedMsg={null}
        />

        <ServerPanel pipelineState={{ ...pipelineState, hackerMode }} />

        <ClientPanel
          clientId="B"
          messages={clientBMessages}
          onSend={handleSendFromB} // ← B can now send!
          isSending={isSending}
          hackerMode={hackerMode}
          interceptedMsg={interceptedMsg}
        />
      </div>
    </div>
  );
}
