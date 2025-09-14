import React from 'react';
import './Message.css';

const Message = ({ message }) => {
  const { text, sender } = message;

  return (
    <div className={`message ${sender === 'user' ? 'user-message' : 'bot-message'}`}>
      <div className="message-bubble">
        {text}
      </div>
    </div>
  );
};

export default Message;
