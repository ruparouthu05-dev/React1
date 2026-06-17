import { useState } from 'react'

export const Home = () => {
    let [count, setCount] = useState(0);
    return(
        <>
        <center>
         {/* <h1>Counter Application</h1> */}
            <h2>Count Value: {count}</h2>
            <button className="btn btn-primary m-2" onClick={() => setCount(count + 1)}>Increment</button>
            <button className="btn btn-danger m-2" onClick={() => setCount(count - 1)}>Decrement</button>
        </center>
        </>
    )
}