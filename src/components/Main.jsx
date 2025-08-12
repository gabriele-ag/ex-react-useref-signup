import {useState, useRef, useEffect, useMemo} from "react"

const Main = () => {

    // const [name, setName] = useState("");
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    // const [specialization, setSpecialization] = useState("");
    // const [experience, setExperience] = useState("");
    const [description, setDescription] = useState("");
    const [errors, setErrors] = useState({});


    const [usernameValid, setUsernameValid] = useState(null);
    const [passwordValid, setPasswordValid] = useState(null);
    const [descriptionValid, setDescriptionValid] = useState(null);


    const nameRef = useRef();
    const specializationRef = useRef();
    const experienceRef = useRef();


    const letters = "abcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()-_=+[]{}|;:'\\\",.<>?/`~";


    const handleSubmit = (e) => {
        e.preventDefault()

        const errors = {}

        const name = nameRef.current.value;
        const specialization = specializationRef.current.value;
        const experience = experienceRef.current.value;

        if(!name.trim()) errors.name = "Il nome completo è obbligatorio"
        if(!username.trim()) errors.username = "L'username è obbligatorio"
        if(!password.trim()) errors.password = "La password è obbligatoria"
        if(!specialization) errors.specialization = "Scegli una specializzazione"
        if(!experience) errors.experience = "Inserisci gli anni di esperienza"
        if(!description.trim()) errors.description = "Immetti una descrizione"

        setErrors(errors)

        const isValid = Object.keys(errors).length === 0

        if (isValid) {
            console.log("Form validato!")

            const formData = {
                name,
                username,
                password,
                specialization,
                experience,
                description
            };

            console.log("Dati inseriti:", formData);
        }
    }

    const validateUsername = (value) => {
    const isValidLength = value.length >= 6;
    const isAlphanumeric = /^[a-zA-Z0-9]+$/.test(value);
    return isValidLength && isAlphanumeric;
    };

    const validatePassword = (value) => {
    const hasLetter = [...value].some((char) => letters.includes(char));
    const hasNumber = [...value].some((char) => numbers.includes(char));
    const hasSymbol = [...value].some((char) => symbols.includes(char));
    return value.length >= 8 && hasLetter && hasNumber && hasSymbol;
    };

    const validateDescription = (value) => {
    const trimmed = value.trim();
    return trimmed.length >= 100 && trimmed.length <= 1000;
    };

    const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    setUsernameValid(validateUsername(value));
    };

    const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordValid(validatePassword(value));
    };

    const handleDescriptionChange = (e) => {
    const value = e.target.value;
    setDescription(value);
    setDescriptionValid(validateDescription(value));
    };



    return (
        <>
        <div className="input-box">
            <form action="" className="flex-box" onSubmit={handleSubmit}>

                <label htmlFor="">Inserisci il nome completo</label>
                <input 
                type="text"
                ref={nameRef}
                placeholder="es: Giovanni Rossi..."/>
                {errors.name && <p className="error">{errors.name}</p>}

                <label htmlFor="">Scegli un username</label>
                <input 
                type="text" 
                value={username}
                onChange={handleUsernameChange} 
                placeholder="es: user95..."/>
                {usernameValid === false && (
                <p className="error"> Deve contenere solo caratteri alfanumerici e almeno 6 caratteri.</p>
                )}
                {usernameValid === true && (
                <p className="success"> Username valido!</p>
                )}

                <label htmlFor="">Scegli una password</label>
                <input 
                type="password"
                value={password}
                onChange={handlePasswordChange}
                placeholder="••••••••" />
                {passwordValid === false && (
                <p className="error"> Deve contenere almeno 8 caratteri, 1 lettera, 1 numero e 1 simbolo</p>
                )}
                {passwordValid === true && <p className="success"> Password valida!</p>}

                <label htmlFor="specialization">Scegli la tua specializzazione</label>
                <select 
                id="specialization" 
                name="specialization" 
                ref={specializationRef}
                >
                    <option value="">-- Seleziona --</option>
                    <option value="frontend">Front-End Development</option>
                    <option value="backend">Back-End Development</option>
                    <option value="fullstack">Full-Stack Development</option>
                    <option value="mobile">Mobile Development</option>
                    <option value="devops">DevOps</option>
                    <option value="data">Data Science</option>
                </select>
                {errors.specialization && <p className="error">{errors.specialization}</p>}

                <label htmlFor="">Inserisci gli anni di esperienza</label>
                <input 
                type="number"
                ref={experienceRef} 
                placeholder="..." />
                {errors.experience && <p className="error">{errors.experience}</p>}

                <label htmlFor="">Dai un breve descrizione dello sviluppatore</label>
                <textarea
                value={description}
                onChange={handleDescriptionChange} 
                placeholder="Lorem ipsum bla bla bla..." />
                {descriptionValid === false && (
                <p className="error">Deve contenere tra 100 e 1000 caratteri.</p>
                )}
                {descriptionValid === true && <p className="success">Descrizione valida!</p>}

                <button type="submit">Registra</button>
            </form>
        </div>
        </>
    )
}

export default Main