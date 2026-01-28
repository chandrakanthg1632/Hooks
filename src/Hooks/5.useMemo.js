// The React useMemo Hook returns a memoized value.
// The useMemo Hook only runs when one of its dependencies update.
// This can improve performance.



import React, { useState, useMemo } from 'react'

function UseMemo() {
    const [number, setNumber] = useState(0)
    const [counter, setcounter] = useState(0)

    function cube(num) {
        console.log('calculation done');
        return Math.pow(num, 3)
    }

    const result = useMemo(() => cube(number), [number])
    
    return (
        <>
            <input type='number' value={number} onChange={(e) => { setNumber(e.target.value) }} />
            <h1>Cube of the number:{result}</h1>
            <br></br>

            <button onClick={() => { setcounter(counter + 1) }}>Counter++</button>
            <h1>{counter}</h1>
        </>
    )
}

export default UseMemo