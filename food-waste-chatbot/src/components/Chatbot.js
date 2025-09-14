import React, { useState, useEffect, useRef } from 'react';
import { FaComments, FaTimes, FaPaperPlane, FaRedo } from 'react-icons/fa';
import Message from './Message';
import { saveChatMessage, loadChatHistory } from '../services/firebase';
import './Chatbot.css';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(true);
  const messagesEndRef = useRef(null);
  const userId = 'demo-user'; // For demo purposes

  const recommendedQuestions = [
    "How do I donate food as a restaurant?",
    "What happens if my food is expiring soon?",
    "How can NGOs request food?",
    "How do I track my donation history?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      loadChatHistory(userId).then((history) => {
        if (history.length > 0) {
          setMessages(history.map(msg => ({ text: msg.message, sender: msg.sender, timestamp: msg.timestamp.toDate() })));
          setShowRecommendations(false);
        }
      }).catch(console.error);
    }
  }, [isOpen, userId, messages.length]);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const startNewConversation = () => {
    setMessages([]);
    setShowRecommendations(true);
  };

  const handleSend = async () => {
    if (input.trim()) {
      const userMessage = { text: input, sender: 'user', timestamp: new Date() };
      setMessages(prev => [...prev, userMessage]);
      setInput('');
      setIsTyping(true);

      // Call AI API for bot response
      import('../services/aiApi').then(({ getBotResponse }) => {
        getBotResponse(input, 'Restaurant').then((response) => {
          const botMessage = { text: response, sender: 'bot', timestamp: new Date() };
          setMessages(prev => [...prev, botMessage]);
          setIsTyping(false);
        }).catch(() => {
          const botMessage = { text: 'Sorry, I am having trouble responding right now.', sender: 'bot', timestamp: new Date() };
          setMessages(prev => [...prev, botMessage]);
          setIsTyping(false);
        });
      });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Chat Icon */}
      <div className="chatbot-icon" onClick={toggleChat}>
        <FaComments />
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <h3>Food Waste Assistant</h3>
            <button className="close-btn" onClick={toggleChat}>
              <FaTimes />
            </button>
          </div>

          <div className="messages-container">
            {showRecommendations && messages.length === 0 && (
              <div className="recommendations">
                {recommendedQuestions.map((question, index) => (
                  <button
                    key={index}
                    className="recommendation-btn"
                    onClick={() => {
                      setInput(question);
                      setShowRecommendations(false);
                      handleSend();
                    }}
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
            {messages.map((msg, index) => (
              <Message key={index} message={msg} />
            ))}
            {isTyping && <div className="typing-indicator">Bot is typing...</div>}
            <div ref={messagesEndRef} />
          </div>

          <div className="input-container">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
            />
            <button onClick={handleSend} disabled={!input.trim()}>
              <FaPaperPlane />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
