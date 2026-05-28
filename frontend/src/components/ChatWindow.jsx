import React, { useState, useRef, useEffect } from 'react';

const ChatWindow = () => {
  const [messages, setMessages] = useState([
    { role: 'system', content: 'Hello! I am the Travelport AI Infrastructure Assistant. Ask me anything about our servers.' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    // Mock API Call - Replace with actual fetch to backend
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const dummyServers = [
        { hostname: 'APP-PROD-001', ip: '10.0.1.10', os: 'Linux RHEL 8', env: 'PROD', app: 'Payments', owner: 'Alice Smith' },
        { hostname: 'DB-PROD-001', ip: '10.0.1.20', os: 'Windows 2022', env: 'PROD', app: 'Payments', owner: 'Bob Jones' },
        { hostname: 'APP-DEV-001', ip: '10.0.2.10', os: 'Linux RHEL 8', env: 'DEV', app: 'Booking', owner: 'Charlie Brown' },
        { hostname: 'APP-DR-001', ip: '10.0.3.10', os: 'Linux RHEL 8', env: 'DR', app: 'Booking', owner: 'Alice Smith' }
      ];

      const query = userMessage.content.toLowerCase();
      let responseText = "I couldn't find any specific server matching your query in the current inventory.";

      const matchedServers = dummyServers.filter(s => 
        query.includes(s.hostname.toLowerCase()) || 
        query.includes(s.ip) ||
        (query.includes('owner') && query.includes(s.owner.toLowerCase().split(' ')[0])) ||
        (query.includes(s.app.toLowerCase()))
      );

      if (matchedServers.length > 0) {
        if (matchedServers.length === 1) {
          const s = matchedServers[0];
          
          if (query.includes('owner')) {
            responseText = `The owner of **${s.hostname}** is **${s.owner}**.`;
          } else if (query.includes('ip')) {
            responseText = `The IP address of **${s.hostname}** is **${s.ip}**.`;
          } else if (query.includes('os') || query.includes('operating system')) {
            responseText = `**${s.hostname}** runs on **${s.os}**.`;
          } else if (query.includes('environment') || query.includes('env')) {
            responseText = `**${s.hostname}** is in the **${s.env}** environment.`;
          } else if (query.includes('application') || query.includes('app')) {
            responseText = `**${s.hostname}** belongs to the **${s.app}** application.`;
          } else {
            responseText = `Yes, I found **${s.hostname}**. It has the IP address **${s.ip}** and runs **${s.os}**. It is a **${s.env}** server used for the **${s.app}** application. The owner is **${s.owner}**.`;
          }
        } else {
          responseText = `I found multiple servers matching your query:\n` + matchedServers.map(s => `- **${s.hostname}** (${s.env}, IP: ${s.ip}) owned by ${s.owner}`).join('\n');
        }
      } else if (query.includes('how many') && query.includes('server')) {
        responseText = `We currently have **${dummyServers.length}** servers in the mocked inventory.`;
      }

      const aiResponse = { role: 'system', content: responseText };
      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'system', content: 'Sorry, I encountered an error connecting to the database.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="chat-container animate-fade-in">
      <div className="messages-area">
        {messages.map((msg, index) => (
          <div key={index} className={`message-wrapper ${msg.role}`}>
            <div className={`message-bubble ${msg.role}`}>
              {msg.role === 'system' && <span className="bot-icon">🤖</span>}
              <p>{msg.content}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="message-wrapper system">
            <div className="message-bubble system loading">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="input-area glass-panel">
        <form onSubmit={handleSend} className="chat-form">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about servers, IPs, owners..."
            className="chat-input"
            disabled={isLoading}
          />
          <button type="submit" className="send-btn" disabled={isLoading || !input.trim()}>
            Send ↗
          </button>
        </form>
      </div>

      <style jsx>{`
        .chat-container {
          display: flex;
          flex-direction: column;
          height: 100%;
          max-width: 900px;
          margin: 0 auto;
          position: relative;
        }

        .messages-area {
          flex: 1;
          overflow-y: auto;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .message-wrapper {
          display: flex;
          width: 100%;
        }

        .message-wrapper.user {
          justify-content: flex-end;
        }

        .message-wrapper.system {
          justify-content: flex-start;
        }

        .message-bubble {
          max-width: 80%;
          padding: 1rem 1.25rem;
          border-radius: var(--border-radius-lg);
          font-size: 1rem;
          line-height: 1.6;
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          box-shadow: var(--shadow-sm);
        }

        .message-bubble.user {
          background: var(--color-primary);
          color: white;
          border-bottom-right-radius: 4px;
        }

        .message-bubble.system {
          background: var(--bg-panel);
          border: 1px solid var(--border-color);
          border-bottom-left-radius: 4px;
        }

        .bot-icon {
          font-size: 1.25rem;
        }

        .input-area {
          padding: 1.5rem 2rem;
          border-top: 1px solid var(--border-color);
        }

        .chat-form {
          display: flex;
          gap: 1rem;
          background: var(--bg-input);
          padding: 0.5rem;
          border-radius: var(--border-radius-md);
          border: 1px solid var(--border-color);
        }

        .chat-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 0.75rem 1rem;
          font-size: 1rem;
          color: var(--text-primary);
          outline: none;
        }

        .send-btn {
          background: var(--color-primary);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: var(--border-radius-sm);
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .send-btn:hover:not(:disabled) {
          background: var(--color-primary-hover);
        }

        .send-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Loading Dots */
        .loading {
          display: flex;
          align-items: center;
          gap: 4px;
          height: 48px;
        }
        
        .dot {
          width: 8px;
          height: 8px;
          background: var(--text-secondary);
          border-radius: 50%;
          animation: pulse 1.5s infinite;
        }
        .dot:nth-child(2) { animation-delay: 0.2s; }
        .dot:nth-child(3) { animation-delay: 0.4s; }
      `}</style>
    </div>
  );
};

export default ChatWindow;
