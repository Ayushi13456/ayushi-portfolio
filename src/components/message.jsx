const handleClick=()=>{
    console.log("Hello Ayushi")
}

const Message = () => {
    return (
        <div>
            <h1>Message Component</h1>
            <button onClick={handleClick}>Say Hello</button>
        </div>
    )
}

export default Message
