// 1️⃣ on importe useState pour stocker ce que l'utilisateur tape
// 2️⃣ on importe useNavigate pour rediriger vers la page student
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Slogo from '../assets/phtos/student.png'
import '../style.css/global.css'

function Sform() {

    // useState → chaque variable a une valeur ET une fonction pour la changer
    const [id, setId] = useState("")           // stocke ce que l'user tape dans ID
    const [password, setPassword] = useState("") // stocke le mot de passe
    const [erreur, setErreur] = useState("")   // stocke le message d'erreur

    // useNavigate → nous donne une fonction pour changer de page
    const navigate = useNavigate()

    // cette fonction s'exécute quand on clique sur "connecter"
    const handleSubmit = async (e) => {
        // e.preventDefault() → TRÈS IMPORTANT
        // sans ça, le formulaire recharge la page automatiquement
        // et on perd tout ce qu'on a tapé
        e.preventDefault()

        // on efface l'ancienne erreur à chaque tentative
        setErreur("")

        // fetch() → envoie une requête HTTP à notre fichier PHP
        // method POST → on envoie des données (pas juste lire une page)
        const response = await fetch("http://localhost/projet/login.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            // JSON.stringify → convertit l'objet JS en texte JSON
            // { id: id, password: password } → on envoie les deux valeurs
            body: JSON.stringify({ id: id, password: password })
        })

        // .json() → lit la réponse que PHP nous a envoyée
        const data = await response.json()

        // data.success → c'est la valeur "success" que PHP a mis dans json_encode()
        if (data.success === true) {
            // sessionStorage → mémoire du navigateur, disparait quand on ferme l'onglet
            // on sauvegarde les infos du stagiaire pour les lire dans la page suivante
            sessionStorage.setItem("stagiaire", JSON.stringify(data))

            // navigate → redirige vers la page /student
            navigate("/student/student-page")
        } else {
            // si PHP a retourné success: false → on affiche le message d'erreur
            setErreur(data.message)
        }
    }

    return(
        <>
        <h1 className='titreS'>Student login</h1>

        {/* onSubmit → quand l'user clique sur le bouton, handleSubmit s'exécute */}
        <form onSubmit={handleSubmit}>
            <img src={Slogo} alt="etudent" />

            <div className="ID-etudent">
                <label htmlFor="">ID</label>
                {/* onChange → à chaque frappe, on met à jour la variable id */}
                {/* value={id} → l'input affiche toujours ce qui est dans le state */}
                <input
                    type="text"
                    placeholder='enter you ID'
                    value={id}
                    onChange={(e) => setId(e.target.value)}
                />
            </div>

            <div className="pass-etudent">
                <label htmlFor="">password</label>
                <input
                    type="password"
                    placeholder='enter you password'
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            {/* on affiche l'erreur seulement si erreur n'est pas vide "" */}
            {erreur && <p style={{ color: "red", padding:'10px'}}>⚠️ {erreur}</p>}

            <button>connecter</button>
        </form>
        </>
    )
}

export default Sform
