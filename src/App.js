import { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = { role: "user", text: message };
    const updatedChat = [...chat, userMessage];
    
    setChat(updatedChat);
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/chat", { 
        message: message,
        history: chat 
      });

      setChat([...updatedChat, { role: "bot", text: res.data.reply }]);
    } catch (error) {
      console.error("Frontend Error:", error);
      setChat([...updatedChat, { role: "bot", text: "Error" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <div className="status-dot"></div>
          <h2 className="title">AI Assistant</h2>
        </div>

        <div className="chatBox">
          {chat.map((msg, index) => (
            <div key={index} className={`message-wrapper ${msg.role === "user" ? "user-wrapper" : "ai-wrapper"}`}>
              <div className={`message-bubble ${msg.role}`}>
                <span className="role-label">{msg.role}</span>
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
          {loading && <div className="loading-dots">Typing...</div>}
          <div ref={scrollRef} />
        </div>

        <div className="inputBox">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="write your message"
            className="input"
          />
          <button onClick={sendMessage} className="button" disabled={loading}>
            {loading ? "..." : "send"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;