import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import '../style.css/global.css'

function Fonctionnaire() {

    const [fonctionnaire, setFonctionnaire] = useState(null)

    // section ajouter document
    const [idRecherche, setIdRecherche]     = useState("")
    const [studentTrouve, setStudentTrouve] = useState(null)
    const [errRecherche, setErrRecherche]   = useState("")
    const [typeChoisi, setTypeChoisi]       = useState("")
    const [showForm, setShowForm]           = useState(false)

    // section tous les documents
    const [grouped, setGrouped]             = useState({})
    const [niveauActif, setNiveauActif]     = useState(null)

    // section recherche documents par ID
    const [searchId, setSearchId]           = useState("")
    const [searchResults, setSearchResults] = useState([])
    const [searchDone, setSearchDone]       = useState(false)
    const [errSearch, setErrSearch]         = useState("")

    const navigate = useNavigate()

    useEffect(() => {
        const data = sessionStorage.getItem("fonctionnaire")
        if (data === null) {
            navigate("/")
        } else {
            setFonctionnaire(JSON.parse(data))
            chargerTousDocuments()
        }
    }, [])

    const chargerTousDocuments = async () => {
        const response = await fetch("http://localhost/projet/get-all-documents.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({})
        })
        const data = await response.json()
        if (data.success) setGrouped(data.grouped)
    }

    const rechercherStudent = async () => {
        setErrRecherche("")
        setStudentTrouve(null)
        if (idRecherche === "") { setErrRecherche("Entrez un ID étudiant."); return }

        const response = await fetch("http://localhost/projet/get-student.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_student: idRecherche })
        })
        const data = await response.json()
        if (data.success) setStudentTrouve(data.student)
        else setErrRecherche(data.message)
    }

    const ajouterDocument = async () => {
        if (typeChoisi === "") return

        const response = await fetch("http://localhost/projet/add-document.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                id_student:    studentTrouve.id_student,
                type_document: typeChoisi
            })
        })
        const data = await response.json()
        if (data.success) {
            setShowForm(false)
            setTypeChoisi("")
            setStudentTrouve(null)
            setIdRecherche("")
            chargerTousDocuments()
        }
    }

    const supprimerDocument = async (id) => {
        const response = await fetch("http://localhost/projet/delete-document.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: id })
        })
        const data = await response.json()
        if (data.success) {
            chargerTousDocuments()
            if (searchDone) rechercherParId()
        }
    }

    // le fonctionnaire peut seulement changer pris → delivred
    const livrerDocument = async (doc) => {
        if (doc.etat !== "pris") return  // bloqué si pas "pris"

        const response = await fetch("http://localhost/projet/update-etat.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: doc.id, etat: "delivred" })
        })
        const data = await response.json()
        if (data.success) {
            chargerTousDocuments()
            if (searchDone) rechercherParId()
        }
    }

    // recherche documents par ID étudiant — onClick seulement
    const rechercherParId = async () => {
        setErrSearch("")
        if (searchId === "") { setErrSearch("Entrez un ID étudiant."); return }

        const response = await fetch("http://localhost/projet/search-documents.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id_student: searchId })
        })
        const data = await response.json()
        if (data.success) {
            setSearchResults(data.documents)
            setSearchDone(true)
        }
    }

    const getBadgeClass = (etat) => {
        if (etat === "en cours") return "badge badge-encours"
        if (etat === "pris")     return "badge badge-pris"
        if (etat === "delivred") return "badge badge-delivred"
        return "badge badge-declined"
    }

    if (fonctionnaire === null) return null

    // composant carte document réutilisable
    const DocCard = ({ doc }) => (
        <div className="fonc-doc-card">
            <div>
                <p className="doc-card-type">{doc.type_document}</p>
                <p className="doc-card-info">👤 {doc.prenom} {doc.nom} — 🎓 {doc.niveau}</p>
                <p className="doc-card-info">📅 {doc.date_creation}</p>
                <span className={getBadgeClass(doc.etat)}>{doc.etat}</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {/* bouton livrer — seulement si etat === "pris" */}
                {doc.etat === "pris" && (
                    <button className="btn btn-primary btn-sm" onClick={() => livrerDocument(doc)}>
                        📦 Livrer
                    </button>
                )}
                <button className="btn btn-danger btn-sm" onClick={() => supprimerDocument(doc.id)}>
                    🗑️
                </button>
            </div>
        </div>
    )

    return (
        <div className="page-wrapper">

            {/* ===== HEADER ===== */}
            <header className="student-header">
                <div>
                    <h2 className="student-greeting">
                        <span>Bonjour,</span> {fonctionnaire.prenom} {fonctionnaire.nom}
                    </h2>
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>Fonctionnaire</p>
                </div>
                <button className="btn btn-ghost" onClick={() => { sessionStorage.clear(); navigate("/") }}>
                    Déconnexion
                </button>
            </header>

            <main className="page-main">

                {/* ===== 1. AJOUTER UN DOCUMENT ===== */}
                <div className="card">
                    <h3 className="card-title">➕ Ajouter un document</h3>

                    <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="ID de l'étudiant (ex: 1)"
                            value={idRecherche}
                            onChange={(e) => setIdRecherche(e.target.value)}
                            style={{ flex: 1 }}
                        />
                        <button className="btn btn-primary" onClick={rechercherStudent}>
                            🔍 Rechercher
                        </button>
                    </div>

                    {errRecherche && <p className="form-error">⚠️ {errRecherche}</p>}

                    {studentTrouve && (
                        <div className="student-result-card">
                            <div className="student-avatar">
                                {studentTrouve.prenom[0]}{studentTrouve.nom[0]}
                            </div>
                            <div style={{ flex: 1 }}>
                                <p style={{ fontWeight: "700", color: "var(--dark)", margin: 0 }}>
                                    {studentTrouve.prenom} {studentTrouve.nom}
                                </p>
                                <p style={{ color: "var(--text-light)", fontSize: "13px", margin: "4px 0 0" }}>
                                    🎓 {studentTrouve.niveau}
                                </p>
                            </div>
                            <button className="btn btn-gold btn-sm" onClick={() => setShowForm(true)}>
                                + Ajouter
                            </button>
                        </div>
                    )}
                </div>

                {/* ===== 2. RECHERCHE DOCUMENTS PAR ID ===== */}
                <div className="card card-gold">
                    <h3 className="card-title">🔎 Rechercher documents d'un étudiant</h3>

                    <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                        <input
                            type="text"
                            className="form-input"
                            placeholder="ID de l'étudiant..."
                            value={searchId}
                            onChange={(e) => setSearchId(e.target.value)}
                            style={{ flex: 1 }}
                        />
                        <button className="btn btn-gold" onClick={rechercherParId}>
                            🔍 Rechercher
                        </button>
                        {searchDone && (
                            <button className="btn btn-outline" onClick={() => {
                                setSearchResults([])
                                setSearchId("")
                                setSearchDone(false)
                            }}>
                                ✕ Effacer
                            </button>
                        )}
                    </div>

                    {errSearch && <p className="form-error">⚠️ {errSearch}</p>}

                    {searchDone && (
                        searchResults.length === 0 ? (
                            <p style={{ color: "var(--text-light)", fontSize: "14px" }}>Aucun document trouvé.</p>
                        ) : (
                            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                {searchResults.map((doc) => <DocCard key={doc.id} doc={doc} />)}
                            </div>
                        )
                    )}
                </div>

                {/* ===== 3. TOUS LES DOCUMENTS PAR NIVEAU ===== */}
                <div className="card">
                    <h3 className="card-title">📂 Documents par niveau</h3>

                    {Object.keys(grouped).length === 0 ? (
                        <p style={{ color: "var(--text-light)", fontSize: "14px" }}>Aucun document.</p>
                    ) : (
                        Object.keys(grouped).map((niveau) => (
                            <div key={niveau} className="niveau-block">
                                <div
                                    className="niveau-header"
                                    onClick={() => setNiveauActif(niveauActif === niveau ? null : niveau)}
                                >
                                    <span>🎓 {niveau}</span>
                                    <span className="niveau-count">{grouped[niveau].length}</span>
                                    <span>{niveauActif === niveau ? "▲" : "▼"}</span>
                                </div>

                                {niveauActif === niveau && (
                                    <div className="niveau-body">
                                        {grouped[niveau].map((doc) => <DocCard key={doc.id} doc={doc} />)}
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </main>

            <footer className="footer">
                © {new Date().getFullYear()} Université Mohammed Premier — Oujda
            </footer>

            {/* ===== POPUP AJOUT DOCUMENT ===== */}
            {showForm && studentTrouve && (
                <div className="overlay">
                    <div className="popup">
                        <h3 className="popup-title">Choisir un type de document</h3>
                        <p style={{ textAlign: "center", color: "var(--text-light)", fontSize: "14px", marginBottom: "20px" }}>
                            Pour : <strong>{studentTrouve.prenom} {studentTrouve.nom}</strong>
                        </p>
                        <div className="form-group">
                            <select
                                className="form-select"
                                value={typeChoisi}
                                onChange={(e) => setTypeChoisi(e.target.value)}
                            >
                                <option value="">-- Sélectionner --</option>
                                <option value="Attestation de scolarité">Attestation de scolarité</option>
                                <option value="Relevé de notes">Relevé de notes</option>
                                <option value="Récupération de diplôme">Récupération de diplôme</option>
                            </select>
                        </div>
                        <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                            <button className="btn btn-primary" style={{ flex: 1 }} onClick={ajouterDocument}>✅ Ajout</button>
                            <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowForm(false)}>Annuler</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Fonctionnaire