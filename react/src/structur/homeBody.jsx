import { Link } from 'react-router-dom'
import '../style.css/global.css'

function HomeHero() {
  return (
    <section className="hero">
        <div className="hero-content">
            <h1>Gestion des dossiers <span>étudiants</span></h1>
            <p>
                Plateforme dédiée à la gestion centralisée des dossiers étudiants,
                permettant la consultation et la mise à jour des données.
            </p>
            {/* bouton supplémentaire dans le hero pour inviter à se connecter */}
            <Link className="hero-btn" to="/login">Accéder à la plateforme →</Link>
        </div>
    </section>
  );
}

export default HomeHero;