import { useEffect, useRef, useState } from "react";
import axios from "axios";

function ChatBox({ ready }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello. Upload a PDF and ask me anything from the document.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const askQuestion = async () => {
    if (!ready || !question.trim()) return;

    const currentQuestion = question;
    setMessages((prev) => [...prev, { role: "user", text: currentQuestion }]);
    setQuestion("");
    setLoading(true);

    try {
      const res = await axios.post("http://127.0.0.1:5000/api/chat", {
        question: currentQuestion,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: res.data.answer || "No answer returned.",
        },
      ]);
    } catch (error) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Something went wrong while getting the answer.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      askQuestion();
    }
  };

  return (
    <div className="chat-wrapper">
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div
            key={`${msg.role}-${index}`}
            className={`message-row ${msg.role === "user" ? "user" : "assistant"}`}
          >
            <div className={`message-bubble ${msg.role}`}>
              <div className="message-role">
                {msg.role === "user" ? "You" : "Assistant"}
              </div>
              <div>{msg.text}</div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="message-row assistant">
            <div className="message-bubble assistant">
              <div className="message-role">Assistant</div>
              <div className="typing">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {!ready && (
        <div className="helper-message" style={{ marginBottom: "12px" }}>
          Please upload and process a PDF first.
        </div>
      )}

      <div className="chat-input-area">
        <textarea
          className="chat-input"
          rows="3"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            ready
              ? "Ask a question about the uploaded PDF..."
              : "Upload a PDF first..."
          }
          disabled={!ready || loading}
        />

        <button
          className="primary-button send-button"
          onClick={askQuestion}
          disabled={!ready || loading || !question.trim()}
        >
          {loading ? "Thinking..." : "Send"}
        </button>
      </div>
    </div>
  );
}

export default ChatBox;