// The React useCallback Hook returns a memoized callback function.
// This allows us to isolate resource intensive functions so that they will not automatically run on every render.
// The useCallback Hook only runs when one of its dependencies update.
// This can improve performance.

import React, { useCallback, useState } from 'react'

const Header = () => {
    console.log("header rendered");
    return (
        <>
            <h2>Header</h2>
        </>
    )
}
export default Header