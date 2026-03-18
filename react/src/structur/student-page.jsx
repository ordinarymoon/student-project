import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import '../style.css/global.css'

function Student() {

    const [stagiaire, setStagiaire]   = useState(null)
    const [documents, setDocuments]   = useState([])
    const [showForm, setShowForm]     = useState(false)
    const [typeChoisi, setTypeChoisi] = useState("")
    const [filtreEtat, setFiltreEtat] = useState("en cours")
    const navigate = useNavigate()

    useEffect(() => {
        const data = sessionStorage.getItem("stagiaire")
        if (data === null) {
            navigate("/")
        } else {
            const s = JSON.parse(data)
            setStagiaire(s)
            chargerDocuments(s.id_student)
        }
    }, [])

    const chargerDocuments = async (id_student) => {
        const response = await fetch("http://localhost/projet/get-documents.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_student: id_student })
        })
        const data = await response.json()
        if (data.success) setDocuments(data.documents)
    }

    const ajouterDocument = async () => {
        if (typeChoisi === "") return

        const response = await fetch("http://localhost/projet/add-document.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id_student:    stagiaire.id_student,
                type_document: typeChoisi
            })
        })
        const data = await response.json()
        if (data.success) {
            setShowForm(false)
            setTypeChoisi("")
            chargerDocuments(stagiaire.id_student)
        }
    }

    // retourne la classe CSS du badge selon l'état
    const getBadgeClass = (etat) => {
        if (etat === "en cours") return "badge badge-encours"
        if (etat === "pris")     return "badge badge-pris"
        if (etat === "delivred") return "badge badge-delivred"
        return "badge badge-declined"
    }

    if (stagiaire === null) return null

    const documentsFiltres = documents.filter(doc => doc.etat === filtreEtat)

    return (
        <>
            {/* ===== HEADER ===== */}
            <header className="student-info">
                <h1 className="greeting">
                    <span>Bonjour</span> {stagiaire.prenom} {stagiaire.nom}
                </h1>
                <p className="neavaue">🎓 {stagiaire.niveau}</p>

                <button className="Add" onClick={() => setShowForm(true)}>
                    demander un document +
                </button>

                <button className="deconx" onClick={() => {
                    sessionStorage.clear()
                    navigate("/")
                }}>
                    Déconnexion
                </button>
            </header>

            {/* ===== POPUP DEMANDE DOCUMENT ===== */}
            {showForm && (
                <div className="form-overlay">
                    <div className="form-popup">
                        <h3>Choisir un type de document</h3>
                        <select
                            value={typeChoisi}
                            onChange={(e) => setTypeChoisi(e.target.value)}
                        >
                            <option value="">-- Sélectionner --</option>
                            <option value="Attestation de scolarité">Attestation de scolarité</option>
                            <option value="Relevé de notes">Relevé de notes</option>
                            <option value="Récupération de diplôme">Récupération de diplôme</option>
                        </select>
                        <div className="btns">
                            <button className="Annuler" onClick={() => setShowForm(false)}>Annuler</button>
                            <button className="Ajout" onClick={ajouterDocument}>Ajout</button>
                        </div>
                    </div>
                </div>
            )}

            <main>
                {/* ===== TABS FILTRES ===== */}
                <div className="type-docu">
                    <button
                        className={filtreEtat === "en cours" ? "tab-active" : ""}
                        onClick={() => setFiltreEtat("en cours")}
                    >
                        ⏳ En cours
                    </button>
                    <button
                        className={filtreEtat === "pris" ? "tab-active" : ""}
                        onClick={() => setFiltreEtat("pris")}
                    >
                        📋 Pris
                    </button>
                    <button
                        className={filtreEtat === "delivred" ? "tab-active" : ""}
                        onClick={() => setFiltreEtat("delivred")}
                    >
                        ✅ Delivred
                    </button>
                    <button
                        className={filtreEtat === "declined" ? "tab-active" : ""}
                        onClick={() => setFiltreEtat("declined")}
                    >
                        ❌ Décliné
                    </button>
                </div>

                {/* ===== LISTE DOCUMENTS ===== */}
                <div className="documents-list">
                    {documentsFiltres.length === 0 ? (
                        <p style={{ color: "var(--text-light)", padding: "20px 0" }}>
                            Aucun document dans cette catégorie.
                        </p>
                    ) : (
                        documentsFiltres.map((doc) => (
                            <div key={doc.id} className="document-card">
                                <p><strong>{doc.type_document}</strong></p>
                                {/* badge coloré selon l'état */}
                                <p>
                                    État : <span className={getBadgeClass(doc.etat)}>{doc.etat}</span>
                                </p>
                                <p>📅 {doc.date_creation}</p>
                                {/* si décliné → affiche la raison du chef */}
                                {doc.etat === "declined" && doc.raison && (
                                    <p style={{ color: "#e53e3e", fontSize: "13px", marginTop: "6px", fontStyle: "italic" }}>
                                        💬 Raison: {doc.raison}
                                    </p>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </main>
        </>
    )
}

export default Student