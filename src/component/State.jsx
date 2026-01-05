import { useState } from "react";

// function State() {
    // const [count, setCount] = useState(1)
    // const [text,setText]=useState("")

    // function increment() {
    //     setCount(count + 1)
    // }
    // function decrement() {
    //     if (count > 1) {
    //         setCount(count - 1)
    //     }
    // }
    // function inputText(e){
    //     setText(e.target.value)

    // }
    
    
    
    // return (
        
    //     <>
    //         <center>
            
    //         <h2>Count:{count}</h2>
    //         <button onClick={increment}>Increment</button>
    //         <button onClick={decrement}>Decrement</button>

    //         <div>
    //             <input value={text} onChange={inputText}/>
    //             <p>{text}</p>
    //         </div>
    //         </center>

            
    //     </>
        
    // )}

function State()
{


    const[like,setLike]=useState(false)
    function likebtn(){
        setLike(!like)
    }
   
   
    return(
        <>
        <center></center>
        <h1>{like ? "🤍 Disliked" : "❤️ Liked"}</h1>
        <button onClick={likebtn}>{like? "Like" : "DisLike"}</button>
        </>

    )

    
}
export default State