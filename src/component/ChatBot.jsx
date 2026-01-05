import user from "../assets/user.jpg";
import chatbot from "../assets/chatbot.jpg";

function ChatText({ message, sender }) {
  return (
    <>
    <div className={`chat-message ${sender}`}>
      {sender === "chatbot" && (
        <img src={chatbot} className="avatar" alt="robot" />
      )}

      <div className="chat-bubble">{message}</div>

      {sender === "user" && (
        <img src={user} className="avatar" alt="user" />
      )}
    </div>
    </>
  )
}

export default ChatText