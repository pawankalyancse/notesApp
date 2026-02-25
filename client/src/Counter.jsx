import { useState } from "react"

const Counter = () => {

    let [count, setCount] = useState(0);

    const handleClickEvent = (add) => {
        setCount(prev => prev + add)
    }

    return (
        <>
            <div>count: {count}</div>
            <button onClick={() => { handleClickEvent(5) }}>+5</button>
            <button onClick={() => { handleClickEvent(-2) }}>-2</button>
            <button onClick={() => { setCount(0) }}>RESET</button>
        </>
    );
}

export default Counter;