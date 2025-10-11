import dayjs from 'dayjs';
import userImg from '../assets/Gojo.jpeg';
import robotImg from '../assets/robot.png';
import './ChatMessage.css'

function ChatMessage({ message, sender, time }) {
  return (
    <div
      className={
        sender === 'user'
          ? 'chat-message-user'
          : 'chat-message-robot'
      }
    >
      {sender === 'robot' && (
        <img src={robotImg} className="chat-message-profile" />
      )}

      <div className="chat-message-text">
        {message}
        {time && (
          <div className="chat-message-time">
            {dayjs(time).format('h:mma')}
          </div>
        )}
      </div>

      {sender === 'user' && (
        <img src={userImg} className="chat-message-profile" />
      )}
    </div>
  );
}

export default ChatMessage;