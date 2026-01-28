// The useEffect Hook allows you to perform side effects in your components.
// Some examples of side effects are: fetching data, directly updating the DOM, and timers.
// useEffect accepts two arguments. The second argument is optional.
// useEffect(<function>, <dependency>)



import React, { useEffect, useState } from 'react'

function UseEffect() {
    const [count, setCount] = useState(0)

    // useEffect(() => {
    //  const timer=   setTimeout(() => {
    //         setCount(count => count + 1)
    //     }, 2000)
    //     return () => clearTimeout(timer);  
    // })

    useEffect(() => {
      const timer=  setTimeout(() => {
            setCount(count => count + 1)
        }, 2000)
        return () => clearTimeout(timer);  
    },[])

    // useEffect(() => {
    //     const timer = setTimeout(() => {
    //         setCount(count => count + 1);  
    //     }, 2000);

    //     return () => clearTimeout(timer);  
    // }, [count]);  



    return (
        <>
            <h1>{count}</h1>
        </>
    )

}

export default UseEffect
