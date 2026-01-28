import React, { useContext } from 'react'

import { Appcontext } from './8.useContext'

const Page2 = () => {
    const phone = useContext(Appcontext)
    return (
        <>
            Page 2
            <br />
            {phone}
        </>
    )
}
export default Page2