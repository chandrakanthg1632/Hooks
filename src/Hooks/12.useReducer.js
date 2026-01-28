// The useReducer Hook is similar to the useState Hook.
// It allows for custom state logic.
// If you find yourself keeping track of multiple pieces of state that rely on complex logic, useReducer may be useful.
// useReducer(<reducer>, <initialState>)
// The reducer function contains your custom state logic and the initialStatecan be a simple value but generally will contain an object.
// The useReducer Hook returns the current stateand a dispatchmethod.


import React, { useState } from 'react'
import { useReducer } from 'react'

function UseReducer() {
    const initialState = { count: 0 }

    const reducer = (state, action) => {
        switch (action.type) {
            case 'increase': {
                return { count: state.count + 1 }
            }
            case 'decrease': {
                return { count: state.count - 1 }
            }
            case 'input': {
                return { count: action.payload }

            }
            default: {
                return state
            }
        }
    }
    // useReducer(<reducer>, <initialState>)
    const [state, dispatch] = useReducer(reducer, initialState)
    return (
        <>
            <h1>{state.count}</h1>
            <button onClick={() => dispatch({ type: 'increase' })}>Increase</button>
            <button onClick={() => dispatch({ type: 'decrease' })}>Decrease</button>
            <br /><br />
            <input type='number' value={state.count} onChange={(e) => dispatch({ type: 'input', payload: Number(e.target.value) })} />
        </>
    )
}
export default UseReducer