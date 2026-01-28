// React Context is a way to manage state globally.
// It can be used together with the useState Hook to share state between deeply nested components more easily than with useState alone.
import { createContext } from "react";

export const Appcontext = createContext()

const ContextProvider = (props) => {
    const phone = '9944297180'

    return (
        <>
            <Appcontext.Provider value={phone}>
                {props.children}
            </Appcontext.Provider>
        </>
    )
}
export default ContextProvider