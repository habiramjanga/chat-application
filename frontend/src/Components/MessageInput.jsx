import {React,useState} from 'react'

function MessageInput() {
  const [inputValue, setInputValue] = useState('');
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  const handleSendMessage = () => {
    // Logic to send the message
    console.log("Sending message:", inputValue);
    setInputValue('');
  };
  return (
    <div className="message-input">
      <textarea 
      value={inputValue} 
      placeholder="Type your message..."
      onChange={handleInputChange}
      />
      <button onClick={handleSendMessage}>Send</button>
    </div>
  )
}

export default MessageInput