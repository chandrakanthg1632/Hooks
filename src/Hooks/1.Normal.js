import React from 'react'
//////This Code will not work\\\\\\\

function Normal() {
    let color = 'red'
    const changeColor = () => {
        color = "blue"
    }
    return (
        <>
            <h1>My favourite color is {color}</h1>
            <button onClick={changeColor}>Blue</button>
        </>
    )
}
export default Normal
