import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Clogo from '../assets/phtos/chef.png'
import '../style.css/global.css'

function Cform() {

    const [matricule, setMatricule] = useState("")
    const [password, setPassword]   = useState("")
    const [erreur, setErreur]       = useState("")
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setErreur("")

        const response = await fetch("http://localhost/projet/login-chef.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ matricule: matricule, password: password })
        })

        const data = await response.json()

        if (data.success === true) {
            sessionStorage.setItem("chef", JSON.stringify(data))
            navigate("/chef-page")
        } else {
            setErreur(data.message)
        }
    }

    return (
        <>
        <h1 className="titre">Chef de service login</h1>
        <form onSubmit={handleSubmit} className="Cfomr">
            <img src={Clogo} alt="Chef de service" />

            <div className="ID-Fontionnaire">
                <label>Matricule</label>
                <input
                    type="text"
                    placeholder="Entrez votre matricule"
                    value={matricule}
                    onChange={(e) => setMatricule(e.target.value)}
                />
            </div>

            <div className="pass-Fonctionnaire">
                <label>Mot de passe</label>
                <input
                    type="password"
                    placeholder="Entrez votre mot de passe"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            {erreur && <p className="form-error">⚠️ {erreur}</p>}

            <button className="Cbtn">connecter</button>
        </form>
        </>
    )
}

export default Cform