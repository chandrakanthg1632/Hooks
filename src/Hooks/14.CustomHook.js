// Hooks are reusable functions.
// When you have component logic that needs to be used by multiple components, we can extract that logic to a custom Hook.
// Custom Hooks start with "use". Example: useFetch.

import { useEffect, useState } from "react";

function Custom() {
    const [name, setName] = useState(
        localStorage.getItem('username') ?
            localStorage.getItem('username') : ''
    )

    useEffect(() => {
        localStorage.setItem('username', name)
    }, [name])

    return (
        <>
            <input type="text" onChange={(e) => { setName(e.target.value) }} />
            <h1>Hello {name}</h1>
        </>
    )

}
export default Custom