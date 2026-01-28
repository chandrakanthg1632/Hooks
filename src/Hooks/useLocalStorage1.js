import useLocalStorage from "./useLocalStorage";

function Custom1() {
    const [name, setName] = useLocalStorage('username', '')

    return (
        <>
            <input type="text" value={name} onChange={(e) => { setName(e.target.value) }} />
            {name}
        </>
    )
}
export default Custom1