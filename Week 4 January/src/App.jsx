import React, { useState, useEffect, useRef } from 'react';
import { faqs } from './data/faqs';
import { TFIDFEngine } from './engine/tfidf';
import './App.css';
import './index.css';

const engine = new TFIDFEngine(faqs);
const SIMILARITY_THRESHOLD = 0.2;

const INITIAL_SUGGESTIONS = [
  "B.Tech Admission",
  "SITEEE 2026",
  "Fee Structure",
  "Hostel Fees",
  "Placement Stats"
];

function App() {
  const [messages, setMessages] = useState([
    { text: "Welcome to SIT Nagpur Assistant. How can I help you today?", type: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleAction = async (queryText) => {
    if (!queryText.trim()) return;

    setMessages(prev => [...prev, { text: queryText, type: 'user' }]);
    setIsTyping(true);

    // Simulate natural thinking time
    setTimeout(() => {
      const result = engine.findBestMatch(queryText);

      let response = "";
      if (result.match && result.score > SIMILARITY_THRESHOLD) {
        response = result.match.answer;
      } else {
        response = "I couldn't find a precise match for that. You might want to ask about admissions, fees, or courses. Alternatively, you can reach out to our helpdesk at contact@institute.edu.";
      }

      setMessages(prev => [...prev, { text: response, type: 'bot' }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    const query = input;
    setInput('');
    handleAction(query);
  };

  const onChipClick = (suggestion) => {
    if (isTyping) return;
    handleAction(suggestion);
  };

  return (
    <div className="app-container">
      {/* Dynamic Background */}
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
      </div>

      <div className="chat-window">
        {/* Premium Header */}
        <header className="chat-header">
          <div className="header-icon">🎓</div>
          <div className="header-text">
            <h1>SIT Nagpur AI</h1>
            <p>Ready to assist you 24/7</p>
          </div>
          <div className="status-dot"></div>
        </header>

        {/* Chat Messages */}
        <main className="messages-container">
          {messages.map((msg, idx) => (
            <div key={idx} className={`message ${msg.type}`}>
              {msg.text}
            </div>
          ))}

          {isTyping && (
            <div className="typing">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        {/* Dynamic Suggestions - Only show when not typing and last message was bot */}
        {!isTyping && messages[messages.length - 1].type === 'bot' && (
          <div className="suggestion-chips">
            {INITIAL_SUGGESTIONS.map((s, i) => (
              <div key={i} className="chip" onClick={() => onChipClick(s)}>
                {s}
              </div>
            ))}
          </div>
        )}

        {/* Input Control */}
        <div className="input-area">
          <form onSubmit={handleSend} className="input-container">
            <input
              type="text"
              placeholder="Type your question here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isTyping}
            />
            <button type="submit" className="send-button" disabled={!input.trim() || isTyping}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
