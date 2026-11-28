import { useState, useEffect } from 'react'

// const Counter = () => {
//     const[name,setName]=useState("");
//     const [count, setCount] = useState(0)

//     useEffect(() => {
//         console.log("Component mounted")
//         console.log("Name changed:", name)
//         console.log("Count changed:", count)
//     }, [name,count]);

//     return (
//         <div>
//             <h2>{count}</h2>

//             <button onClick={() => setCount(count + 1)}>
//                 Increase
//             </button>
//             <br/>

//             <input
//                 type="text"
//                 placeholder="Enter your name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//             />
//         </div>
//     )
// }

const Timer = () => {

    const [seconds, setSeconds] = useState(0)

    useEffect(() => {

        const timer = setInterval(() => {
            setSeconds((prevSeconds) => prevSeconds + 1)
        }, 1000)

        return () => {
            clearInterval(timer)
        }

    }, [])

    return (
        <section>
            <h2>Timer: {seconds}</h2>
        </section>
    )
}

export default Timer

// export default Counter