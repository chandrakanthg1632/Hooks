import React, { useContext } from 'react'
import { Appcontext } from './8.useContext'

const Page1 = () => {
    const phone = useContext(Appcontext)
    return (
        <>
            page1 <br />
            {phone}
        </>
    )
}
export default Page1