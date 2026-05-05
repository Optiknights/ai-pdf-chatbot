import { useState } from "react";
import FileUpload from "./components/FileUpload";
import ChatBox from "./components/ChatBox";
import "./styles.css";

function App() {
  const [ready, setReady] = useState(false);
  const [fileName, setFileName] = useState("");

  return (
    <div className="page">
      <div className="background-glow glow-1" />
      <div className="background-glow glow-2" />

      <main className="app-shell">
        <section className="hero-card">
          <div className="badge">AI PDF Chatbot</div>
          <h1>Ask your PDF like a real product demo</h1>
          <p className="hero-text">
            Upload a document, turn it into searchable knowledge, and get clear
            answers in a clean chat interface.
          </p>

          <div className="hero-stats">
            <div className="stat-box">
              <span className="stat-label">Mode</span>
              <strong>Local AI</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Stack</span>
              <strong>React + LangChain</strong>
            </div>
            <div className="stat-box">
              <span className="stat-label">Best use</span>
              <strong>Docs / Manuals / FAQs</strong>
            </div>
          </div>
        </section>

        <section className="workspace">
          <div className="panel upload-panel">
            <div className="panel-header">
              <div>
                <h2>1. Upload PDF</h2>
                <p>Choose one file and process it for chat.</p>
              </div>
            </div>

            <FileUpload setReady={setReady} setFileName={setFileName} />

            {fileName && (
              <div className="selected-file">
                <span className="file-dot" />
                <span>{fileName}</span>
              </div>
            )}
          </div>

          <div className="panel chat-panel">
            <div className="panel-header">
              <div>
                <h2>2. Chat with document</h2>
                <p>
                  {ready
                    ? "Your PDF is ready. Ask a question below."
                    : "Upload a PDF first to unlock chat."}
                </p>
              </div>
              <span className={`status-pill ${ready ? "ready" : "waiting"}`}>
                {ready ? "Ready" : "Waiting"}
              </span>
            </div>

            <ChatBox ready={ready} />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;