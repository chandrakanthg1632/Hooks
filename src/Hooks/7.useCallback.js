import React, { useState, useCallback } from 'react'
import Header from './6.useCallback'

function UseCallback() {
    const [count, setCount] = useState(0)
    const newF = useCallback((count) => { }, [count])
    return (
        <>
            <Header newF={newF} />
            <h1>{count}</h1>
            <button onClick={() => setCount(prev => prev + 1)}>Click here</button>

        </>
    )
}
export default UseCallback