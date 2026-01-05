import "./App.css"
import "./index.css"
import ChatInput from "./component/ChatInput"
import ChatBot from "./component/ChatBot"
import { useEffect, useRef, useState } from "react"

function App() {

  const [chatmessage, setChatmessage] = useState([
    {
      id: "id1",
      message: "Hey Chat",
      sender: "user"
    },
    {
      id: "id2",
      message: "Hii How can I help you",
      sender: "chatbot"
    },
  ])

  const chatContainerRef = useRef(null)

  useEffect(() => {
    const container = chatContainerRef.current
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  })
  return (
    <div className="app">
      <div className="chat-box">
        <div className="chat-header">🤖 Chatbot</div>
        {/* <ChatBot message="Hey Chat" sender="user" />
      <ChatBot message="Hii How can I help you" sender="chatbot" /> */}
        <div className="chat-messages" ref={chatContainerRef}>
          {chatmessage.map((chatmessages) => {
            return (
              <ChatBot message={chatmessages.message} sender={chatmessages.sender} key={chatmessage.id} />
            )
          })}
        </div>
        <ChatInput message={chatmessage} setMessage={setChatmessage} />

      </div>.
    </div>
  )
}
export default App