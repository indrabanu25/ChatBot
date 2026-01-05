import { useState } from "react"

function ChatInput({ message, setMessage }) {
    const [inputText, setInputText] = useState("")
    function handleChange(e) {
        setInputText(e.target.value)
    }

    function keyChange(e) {
        if (e.key === "Enter")
            clickBtn();
    }




    function chatResponse(inputText) {
        const msg = inputText.toLowerCase()
        if (msg.includes('hi') || msg.includes('hey chat')) {
            return "hey how can i hlp you today"
        }
        else if (msg.includes('how can i improve my communication skill')) {
            return "you can read books and listen to english podcasts to improve your ecommunication skill "
        }
        else {
            return " sorry i am not trained witht that question"

        }

    }

    function clickBtn() {

        const newmessage = [
            ...message,
            {
                message: inputText,
                sender: "user",
                id: crypto.randomUUID()
            }
        ]
        setMessage(newmessage)


        const chatReply = chatResponse(inputText)

        setTimeout(() => {
            setMessage([
                ...newmessage,
                {
                    message: chatReply,
                    sender: "chatbot",
                    id: crypto.randomUUID()
                }
            ])
        }, 1000)
        setInputText("")

    }


    return (
        <>
            <div className="chat-input">


                <input value={inputText} onChange={handleChange} onKeyDown={keyChange} placeholder="Send a message" size={30} />
                <button onClick={clickBtn}>Send</button>

            </div>
        </>
    )
}

export default ChatInput