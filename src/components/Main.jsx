import {useState, useRef, useEffect} from "react"

const Main = () => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    

    const handleSubmit = (e) => {
        e.preventDefault()
    }



    return (
        <>
        <div className="input-box">
            <form action="" className="flex-box" onSubmit={handleSubmit}>
                <label htmlFor="">Inserisci il nome completo</label>
                <input 
                type="text"
                placeholder="es: Giovanni Rossi..."/>
                <label htmlFor="">Scegli un username</label>
                <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="es: user95..."/>
                <label htmlFor="">Scegli una password</label>
                <input 
                type="text" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="..." />
                <label htmlFor="specialization">Scegli la tua specializzazione</label>
                <select id="specialization" name="specialization">
                    <option value="">-- Seleziona --</option>
                    <option value="frontend">Front-End Development</option>
                    <option value="backend">Back-End Development</option>
                    <option value="fullstack">Full-Stack Development</option>
                    <option value="mobile">Mobile Development</option>
                    <option value="devops">DevOps</option>
                    <option value="data">Data Science</option>
                </select>
                <label htmlFor="">Inserisci gli anni di esperienza</label>
                <input 
                type="number" 
                placeholder="..." />
                <label htmlFor="">Dai un breve descrizione dello sviluppatore</label>
                <textarea 
                type="textarea" 
                placeholder="Lorem ipsum bla bla bla..." />
            </form>
        </div>
        </>
    )
}

export default Main