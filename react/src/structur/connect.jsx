import Slogo from '../assets/phtos/student.png'
import Flogo from '../assets/phtos/fonctionnaire.png'
import Clogo from '../assets/phtos/chef.png'
import { Link } from 'react-router-dom'
import '../style.css/global.css'

function Connect() {
return (
    <div className="cards-container">

    <Link to="/login/student" className="card">
        <img src={Slogo} alt="student" />
        <h3>Étudiant</h3>
        <span className="btn">Se connecter</span>
    </Link>

    <Link to="/login/fonctionnaire" className="card">
        <img src={Flogo} alt="fonctionnaire" />
        <h3>Fonctionnaire</h3>
        <span className="btn">Se connecter</span>
    </Link>

    <Link to="/login/chef" className="card">
        <img src={Clogo} alt="chef de service" />
        <h3>Chef de service</h3>
        <span className="btn">Se connecter</span>
    </Link>

    </div>
)
}

export default Connect