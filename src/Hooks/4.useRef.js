// The useRef Hook allows you to persist values between renders.
// It can be used to store a mutable value that does not cause a re-render when updated.
// It can be used to access a DOM element directly.



import React, { useEffect, useState, useRef } from 'react'

function UseRef() {
    const [value, setvalue] = useState(0)
    const count = useRef(0)

    useEffect(() => {
        count.current = count.current + 1;
    })

    return (
        <>
   {/* It shows how many times it rendering */}
            <button onClick={() => { setvalue(prev => prev - 1) }}>-1</button>
            <h1>{count.current}</h1>
            <button onClick={() => { setvalue(prev => prev + 1) }}>+1</button>
        </>
    )

}

export default UseRef


// import React, { useEffect, useState, useRef } from 'react'

// function UseRef() {
//     const input = useRef();

//     const btnClicked = () => {
//         console.log(input.current);
//         input.current.style.background = 'red'
//     }
//     return (
//         <>
//             <input type="text" ref={input} />
//             <button onClick={btnClicked}>click here</button>
//         </>
//     )
// }

// export default UseRef