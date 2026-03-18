import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import '../style.css/global.css'

// =====================================================
// COULEURS PAR ÉTAT — chaque état a sa couleur
// =====================================================
const ETAT_COLORS = {
    "en cours": "#f59e0b",
    "pris":     "#3b82f6",
    "delivred": "#10b981",
    "declined": "#ef4444"
}

const TYPE_COLORS = ["#006644", "#C9A84C", "#6366f1"]
const NIVEAU_COLORS = ["#06b6d4", "#8b5cf6", "#f97316", "#ec4899", "#14b8a6"]

// =====================================================
// COMPOSANT PIE CHART (camembert SVG pur)
// =====================================================
function PieChart({ data, colors, title }) {
    // si pas de données
    if (!data || data.length === 0) return <p style={{ color: "var(--text-light)" }}>Aucune donnée</p>

    const total = data.reduce((sum, d) => sum + parseInt(d.total), 0)
    let currentAngle = 0
    const slices = []

    data.forEach((item, i) => {
        const value    = parseInt(item.total)
        const angle    = (value / total) * 360
        const startRad = (currentAngle - 90) * (Math.PI / 180)
        const endRad   = (currentAngle + angle - 90) * (Math.PI / 180)
        const x1 = 100 + 80 * Math.cos(startRad)
        const y1 = 100 + 80 * Math.sin(startRad)
        const x2 = 100 + 80 * Math.cos(endRad)
        const y2 = 100 + 80 * Math.sin(endRad)
        const largeArc = angle > 180 ? 1 : 0
        const midAngle = (currentAngle + angle / 2 - 90) * (Math.PI / 180)
        const lx = 100 + 55 * Math.cos(midAngle)
        const ly = 100 + 55 * Math.sin(midAngle)
        const pct = Math.round((value / total) * 100)

        slices.push({ x1, y1, x2, y2, largeArc, lx, ly, pct, value, color: colors[i % colors.length], label: item.etat || item.type_document || item.niveau })
        currentAngle += angle
    })

    return (
        <div style={{ textAlign: "center" }}>
            <p style={{ fontWeight: "700", color: "var(--dark)", marginBottom: "12px", fontSize: "15px" }}>{title}</p>
            <svg width="200" height="200" viewBox="0 0 200 200" style={{ overflow: "visible" }}>
                {slices.map((s, i) => (
                    <g key={i}>
                        <path
                            d={`M100,100 L${s.x1},${s.y1} A80,80 0 ${s.largeArc},1 ${s.x2},${s.y2} Z`}
                            fill={s.color}
                            stroke="#fff"
                            strokeWidth="2"
                            style={{ transition: "opacity 0.2s", cursor: "pointer" }}
                            onMouseEnter={e => e.target.style.opacity = "0.8"}
                            onMouseLeave={e => e.target.style.opacity = "1"}
                        />
                        {s.pct > 5 && (
                            <text x={s.lx} y={s.ly} textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
                                {s.pct}%
                            </text>
                        )}
                    </g>
                ))}
            </svg>

            {/* légende */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", marginTop: "12px" }}>
                {slices.map((s, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px" }}>
                        <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: s.color, flexShrink: 0 }} />
                        <span style={{ color: "var(--text)" }}>{s.label} ({s.value})</span>
                    </div>
                ))}
            </div>
        </div>
    )
}

// =====================================================
// COMPOSANT BAR CHART (barres SVG pur)
// =====================================================
function BarChart({ data, colors, title, labelKey }) {
    if (!data || data.length === 0) return <p style={{ color: "var(--text-light)" }}>Aucune donnée</p>

    const max     = Math.max(...data.map(d => parseInt(d.total)))
    const barW    = Math.min(60, Math.floor(300 / data.length) - 10)
    const chartW  = data.length * (barW + 16) + 40
    const chartH  = 180

    return (
        <div style={{ textAlign: "center" }}>
            <p style={{ fontWeight: "700", color: "var(--dark)", marginBottom: "12px", fontSize: "15px" }}>{title}</p>
            <svg width={chartW} height={chartH + 50} style={{ overflow: "visible" }}>
                {data.map((item, i) => {
                    const val    = parseInt(item.total)
                    const barH   = max > 0 ? (val / max) * (chartH - 30) : 0
                    const x      = i * (barW + 16) + 30
                    const y      = chartH - barH - 10
                    const color  = colors[i % colors.length]
                    const label  = item[labelKey] || ""
                    const shortL = label.length > 10 ? label.substring(0, 10) + "…" : label

                    return (
                        <g key={i}>
                            {/* barre */}
                            <rect
                                x={x} y={y}
                                width={barW} height={barH}
                                fill={color}
                                rx="4"
                                style={{ transition: "opacity 0.2s", cursor: "pointer" }}
                                onMouseEnter={e => e.target.style.opacity = "0.75"}
                                onMouseLeave={e => e.target.style.opacity = "1"}
                            />
                            {/* valeur au dessus */}
                            <text x={x + barW / 2} y={y - 6} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--dark)">
                                {val}
                            </text>
                            {/* label en bas */}
                            <text x={x + barW / 2} y={chartH + 8} textAnchor="middle" fontSize="10" fill="var(--text-light)">
                                {shortL}
                            </text>
                        </g>
                    )
                })}
                {/* ligne de base */}
                <line x1="20" y1={chartH - 10} x2={chartW - 10} y2={chartH - 10} stroke="var(--border)" strokeWidth="1.5" />
            </svg>
        </div>
    )
}

// =====================================================
// COMPOSANT STAT CARD — chiffre résumé
// =====================================================
function StatCard({ label, value, color }) {
    return (
        <div style={{
            background: "var(--white)",
            borderRadius: "var(--radius)",
            padding: "20px 24px",
            textAlign: "center",
            borderLeft: `5px solid ${color}`,
            boxShadow: "var(--shadow-sm)",
            flex: 1,
            minWidth: "120px"
        }}>
            <p style={{ fontSize: "28px", fontWeight: "800", color: color, margin: 0 }}>{value}</p>
            <p style={{ fontSize: "13px", color: "var(--text-light)", marginTop: "4px" }}>{label}</p>
        </div>
    )
}

// =====================================================
// PAGE CHEF PRINCIPALE
// =====================================================
function Chef() {

    const [chef, setChef]               = useState(null)
    const [grouped, setGrouped]         = useState({})
    const [niveauActif, setNiveauActif] = useState(null)
    const [stats, setStats]             = useState(null)
    const [activeTab, setActiveTab]     = useState("documents") // "documents" ou "stats"

    const [searchId, setSearchId]           = useState("")
    const [searchResults, setSearchResults] = useState([])
    const [searchDone, setSearchDone]       = useState(false)
    const [errSearch, setErrSearch]         = useState("")

    const [showDeclinePopup, setShowDeclinePopup] = useState(false)
    const [docADecliner, setDocADecliner]         = useState(null)
    const [raison, setRaison]                     = useState("")
    const [errRaison, setErrRaison]               = useState("")

    const navigate = useNavigate()

    useEffect(() => {
        const data = sessionStorage.getItem("chef")
        if (data === null) { navigate("/"); return }
        setChef(JSON.parse(data))
        chargerTousDocuments()
        chargerStats()
    }, [])

    const chargerTousDocuments = async () => {
        const res  = await fetch("http://localhost/projet/get-all-documents.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) })
        const data = await res.json()
        if (data.success) setGrouped(data.grouped)
    }

    const chargerStats = async () => {
        const res  = await fetch("http://localhost/projet/get-stats.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({}) })
        const data = await res.json()
        if (data.success) setStats(data)
    }

    const rechercherDocuments = async () => {
        setErrSearch("")
        setSearchResults([])
        if (searchId === "") { setErrSearch("Entrez un ID étudiant."); return }
        const res  = await fetch("http://localhost/projet/search-documents.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id_student: searchId }) })
        const data = await res.json()
        if (data.success) { setSearchResults(data.documents); setSearchDone(true) }
    }

    const validerDocument = async (doc) => {
        if (doc.etat !== "en cours") return
        const res  = await fetch("http://localhost/projet/update-etat.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: doc.id, etat: "pris" }) })
        const data = await res.json()
        if (data.success) { chargerTousDocuments(); chargerStats(); if (searchDone) rechercherDocuments() }
    }

    const ouvrirDeclinePopup = (doc) => {
        setDocADecliner(doc); setRaison(""); setErrRaison(""); setShowDeclinePopup(true)
    }

    const confirmerDeclin = async () => {
        if (raison.trim() === "") { setErrRaison("Veuillez écrire une raison."); return }
        const res  = await fetch("http://localhost/projet/update-etat.php", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: docADecliner.id, etat: "declined", raison: raison }) })
        const data = await res.json()
        if (data.success) {
            setShowDeclinePopup(false); setDocADecliner(null); setRaison("")
            chargerTousDocuments(); chargerStats()
            if (searchDone) rechercherDocuments()
        }
    }

    const getBadgeClass = (etat) => {
        if (etat === "en cours") return "badge badge-encours"
        if (etat === "pris")     return "badge badge-pris"
        if (etat === "delivred") return "badge badge-delivred"
        return "badge badge-declined"
    }

    // total par état pour les stat cards
    const getTotal = (etat) => {
        if (!stats) return 0
        const found = stats.parEtat.find(e => e.etat === etat)
        return found ? found.total : 0
    }

    if (chef === null) return null

    const DocCard = ({ doc }) => (
        <div className="fonc-doc-card">
            <div>
                <p className="doc-card-type">{doc.type_document}</p>
                <p className="doc-card-info">👤 {doc.prenom} {doc.nom} — 🎓 {doc.niveau}</p>
                <p className="doc-card-info">📅 {doc.date_creation}</p>
                <span className={getBadgeClass(doc.etat)}>{doc.etat}</span>
                {doc.etat === "declined" && doc.raison && (
                    <p style={{ color: "var(--danger)", fontSize: "12px", marginTop: "6px", fontStyle: "italic" }}>
                        💬 {doc.raison}
                    </p>
                )}
            </div>
            {doc.etat === "en cours" && (
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <button className="btn btn-primary btn-sm" onClick={() => validerDocument(doc)}>✅ Valider</button>
                    <button className="btn btn-danger btn-sm" onClick={() => ouvrirDeclinePopup(doc)}>❌ Décliner</button>
                </div>
            )}
        </div>
    )

    return (
        <div className="page-wrapper">

            {/* HEADER */}
            <header className="student-header">
                <div>
                    <h2 className="student-greeting"><span>Bonjour,</span> {chef.prenom} {chef.nom}</h2>
                    <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "13px" }}>Chef de service</p>
                </div>
                {/* tabs navigation */}
                <div style={{ display: "flex", gap: "8px", margin: "0 auto" }}>
                    <button
                        className="btn"
                        style={{ background: activeTab === "documents" ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}
                        onClick={() => setActiveTab("documents")}
                    >
                        📂 Documents
                    </button>
                    <button
                        className="btn"
                        style={{ background: activeTab === "stats" ? "rgba(255,255,255,0.25)" : "rgba(255,255,255,0.08)", color: "#fff", border: "1px solid rgba(255,255,255,0.2)" }}
                        onClick={() => setActiveTab("stats")}
                    >
                        📊 Statistiques
                    </button>
                </div>
                <button className="btn btn-ghost" onClick={() => { sessionStorage.clear(); navigate("/") }}>Déconnexion</button>
            </header>

            <main className="page-main">

                {/* ===== TAB DOCUMENTS ===== */}
                {activeTab === "documents" && (
                    <>
                        {/* recherche */}
                        <div className="card card-gold">
                            <h3 className="card-title">🔎 Rechercher documents d'un étudiant</h3>
                            <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
                                <input type="text" className="form-input" placeholder="ID de l'étudiant..." value={searchId} onChange={(e) => setSearchId(e.target.value)} style={{ flex: 1 }} />
                                <button className="btn btn-gold" onClick={rechercherDocuments}>🔍 Rechercher</button>
                                {searchDone && <button className="btn btn-outline" onClick={() => { setSearchResults([]); setSearchId(""); setSearchDone(false) }}>✕</button>}
                            </div>
                            {errSearch && <p className="form-error">⚠️ {errSearch}</p>}
                            {searchDone && (
                                searchResults.length === 0
                                    ? <p style={{ color: "var(--text-light)" }}>Aucun document trouvé.</p>
                                    : <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                        {searchResults.map((doc) => <DocCard key={doc.id} doc={doc} />)}
                                      </div>
                            )}
                        </div>

                        {/* tous les docs par niveau */}
                        <div className="card">
                            <h3 className="card-title">📂 Tous les documents par niveau</h3>
                            {Object.keys(grouped).length === 0
                                ? <p style={{ color: "var(--text-light)" }}>Aucun document.</p>
                                : Object.keys(grouped).map((niveau) => (
                                    <div key={niveau} className="niveau-block">
                                        <div className="niveau-header" onClick={() => setNiveauActif(niveauActif === niveau ? null : niveau)}>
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
                            }
                        </div>
                    </>
                )}

                {/* ===== TAB STATISTIQUES ===== */}
                {activeTab === "stats" && stats && (
                    <>
                        {/* stat cards résumé */}
                        <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                            <StatCard label="En cours"  value={getTotal("en cours")}  color={ETAT_COLORS["en cours"]} />
                            <StatCard label="Pris"      value={getTotal("pris")}      color={ETAT_COLORS["pris"]} />
                            <StatCard label="Delivred"  value={getTotal("delivred")}  color={ETAT_COLORS["delivred"]} />
                            <StatCard label="Décliné"   value={getTotal("declined")}  color={ETAT_COLORS["declined"]} />
                        </div>

                        {/* diagrammes par état */}
                        <div className="card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }}>
                            <PieChart
                                data={stats.parEtat}
                                colors={stats.parEtat.map(e => ETAT_COLORS[e.etat] || "#888")}
                                title="Documents par état"
                            />
                            <BarChart
                                data={stats.parEtat}
                                colors={stats.parEtat.map(e => ETAT_COLORS[e.etat] || "#888")}
                                title="Documents par état"
                                labelKey="etat"
                            />
                        </div>

                        {/* diagrammes par type */}
                        <div className="card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }}>
                            <PieChart
                                data={stats.parType}
                                colors={TYPE_COLORS}
                                title="Documents par type"
                            />
                            <BarChart
                                data={stats.parType}
                                colors={TYPE_COLORS}
                                title="Documents par type"
                                labelKey="type_document"
                            />
                        </div>

                        {/* diagrammes par niveau */}
                        <div className="card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px", alignItems: "center" }}>
                            <PieChart
                                data={stats.parNiveau}
                                colors={NIVEAU_COLORS}
                                title="Documents par niveau"
                            />
                            <BarChart
                                data={stats.parNiveau}
                                colors={NIVEAU_COLORS}
                                title="Documents par niveau"
                                labelKey="niveau"
                            />
                        </div>
                    </>
                )}
            </main>

            <footer className="footer">
                © {new Date().getFullYear()} Université Mohammed Premier — Oujda
            </footer>

            {/* POPUP DÉCLIN */}
            {showDeclinePopup && docADecliner && (
                <div className="overlay">
                    <div className="popup">
                        <h3 className="popup-title">❌ Décliner le document</h3>
                        <p style={{ textAlign: "center", color: "var(--text-light)", fontSize: "14px", marginBottom: "20px" }}>
                            Document : <strong>{docADecliner.type_document}</strong><br />
                            Étudiant : <strong>{docADecliner.prenom} {docADecliner.nom}</strong>
                        </p>
                        <div className="form-group">
                            <label style={{ fontSize: "13px", fontWeight: "600", color: "var(--dark)" }}>Raison du déclin</label>
                            <textarea
                                placeholder="Expliquez pourquoi ce document est décliné..."
                                value={raison}
                                onChange={(e) => setRaison(e.target.value)}
                                rows={4}
                                style={{ padding: "12px 14px", border: "1.5px solid var(--border)", borderRadius: "var(--radius-sm)", fontSize: "14px", fontFamily: "inherit", resize: "vertical", outline: "none", width: "100%" }}
                            />
                        </div>
                        {errRaison && <p className="form-error">⚠️ {errRaison}</p>}
                        <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                            <button className="btn btn-danger" style={{ flex: 1 }} onClick={confirmerDeclin}>❌ Confirmer</button>
                            <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => setShowDeclinePopup(false)}>Annuler</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default Chef