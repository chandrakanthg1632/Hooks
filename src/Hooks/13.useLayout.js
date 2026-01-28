// useLayoutEffect is a version of useEffect that fires before the browser repaints the screen.

import React, { useLayoutEffect, useEffect } from 'react'
function UseLayoutEffect() {
    useEffect(() => {
        console.log('useEffect');
    })
    
    useLayoutEffect(() => {
        console.log('useLayoutEffect');
    })
    return (
        <>
        </>
    )
}
export default UseLayoutEffect
