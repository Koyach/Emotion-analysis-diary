import React, { useState, useEffect, useRef } from 'react';
import { sendChatMessage, ChatMessage } from '../services/api';

interface ChatInterfaceProps {
  sessionId?: string;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ sessionId = 'default-session' }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const currentInput = input;
    setInput('');
    setIsLoading(true);

    // Optimistically add user message
    const userMessage: ChatMessage = { role: 'user', parts: currentInput };
    setMessages(prev => [...prev, userMessage]);

    try {
      // Prepare history for backend
      const historyForBackend = messages.map(m => {
        return {
          role: m.role,
          parts: m.parts 
        };
      }); 
            
      const responseText = await sendChatMessage(currentInput, historyForBackend, sessionId);
      
      const aiMessage: ChatMessage = { role: 'model', parts: responseText };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error: any) {
      console.error('Failed to send message', error);
      const errorMessage: ChatMessage = { role: 'model', parts: 'Error: Could not reach the interviewer AI. ' + (error.message || '') };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', maxWidth: '800px', margin: '0 auto', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#fff' }}>
      <div style={{ flex: 1, overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {messages.length === 0 && (
          <div style={{ textAlign: 'center', color: '#888', marginTop: '20px' }}>
            <p><strong>Hello! I'm your AI Interviewer.</strong></p>
            <p>Tell me about your day, and I'll help analyze your emotions.</p>
          </div>
        )}
        {messages.map((message, index) => (
          <div 
            key={index} 
            style={{ 
              alignSelf: message.role === 'user' ? 'flex-end' : 'flex-start',
              maxWidth: '70%',
              padding: '10px 15px',
              borderRadius: '12px',
              backgroundColor: message.role === 'user' ? '#007bff' : '#f1f1f1',
              color: message.role === 'user' ? '#fff' : '#000',
              whiteSpace: 'pre-wrap'
            }}
          >
            {message.parts}
          </div>
        ))}
        {isLoading && (
          <div style={{ alignSelf: 'flex-start', color: '#888', fontStyle: 'italic' }}>
            AI is thinking...
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div style={{ borderTop: '1px solid #eee', padding: '15px', display: 'flex', gap: '10px' }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your message here..."
          style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ddd', resize: 'none', height: '50px' }}
        />
        <button 
          onClick={handleSend} 
          disabled={isLoading || !input.trim()}
          style={{ 
            padding: '0 20px', 
            borderRadius: '4px', 
            border: 'none', 
            backgroundColor: isLoading ? '#ccc' : '#007bff', 
            color: '#fff',
            cursor: isLoading ? 'not-allowed' : 'pointer'
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatInterface;
