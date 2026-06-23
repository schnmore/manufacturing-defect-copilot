import { useState } from "react";
import "./App.css";

interface Message {
  role: "user" | "assistant";
  content: string;
}

function App() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Welcome to Manufacturing Defect Copilot. Ask me about defects, SOPs, CAPA procedures, or escalation rules.",
    },
  ]);

  const handleSend = async () => {
    if (!question.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: question,
    };

    setMessages((prev) => [...prev, userMessage]);

    // Placeholder response until backend is connected
    const botMessage: Message = {
      role: "assistant",
      content:
        "Backend not connected yet. This response will come from FastAPI + RAG.",
    };

    setMessages((prev) => [...prev, userMessage, botMessage]);

    setQuestion("");
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Manufacturing Defect Copilot</h1>
      </header>

      <div className="chat-container">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${
              message.role === "user" ? "user" : "assistant"
            }`}
          >
            {message.content}
          </div>
        ))}
      </div>

      <div className="input-container">
        <input
          type="text"
          placeholder="Ask a question..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default App;