import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Flogo from '../assets/phtos/fonctionnaire.png'
import '../style.css/global.css'

function Fform() {

    const [matricule, setMatricule] = useState("")
    const [password, setPassword]   = useState("")
    const [erreur, setErreur]       = useState("")

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        // empêche le rechargement de la page
        e.preventDefault()
        setErreur("")

        const response = await fetch("http://localhost/projet/login-fonctionnaire.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ matricule: matricule, password: password })
        })

        const data = await response.json()

        if (data.success === true) {
            // on sauvegarde le fonctionnaire dans sessionStorage
            sessionStorage.setItem("fonctionnaire", JSON.stringify(data))
            // on redirige vers sa page
            navigate("/fonctionnaire-page")
        } else {
            setErreur(data.message)
        }
    }

    return(
        <>
        <h1 className="titre">Fonctionnaire login</h1>
        <form onSubmit={handleSubmit} className='Ffomr'>
            <img src={Flogo} alt="Fontionnaire" />

            <div className="ID-Fontionnaire">
                <label htmlFor="">Matrecule</label>
                <input
                    type="text"
                    placeholder='enter you matrecule'
                    value={matricule}
                    onChange={(e) => setMatricule(e.target.value)}
                />
            </div>

            <div className="pass-Fonctionnaire">
                <label htmlFor="">password</label>
                <input
                    type="password"
                    placeholder='enter you password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            {erreur && <p style={{ color: "red" }}>⚠️ {erreur}</p>}

            <button className='Fbtn'>connecter</button>
        </form>
        </>
    )
}

export default Fform