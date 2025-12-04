import { useState } from "react";
import "./App.css";
export default function Counter(){
    const [count, setCount] = useState(0);
    const increment = () => setCount((prev) => prev + 1);
    const decrement = () => setCount((prev) => prev - 1);
    const resetCount = () => setCount(0);

    return(
        <div className="counter-container">
            <h2 className="counter-value">{count}</h2>
            <div className="counter-buttons">
                <button className="btn" onClick={increment}>+</button>
                <button className="btn" onClick={decrement}>-</button>
                <button className="btn" onClick={resetCount}>Reset</button>
            </div>
        </div>
    )
}