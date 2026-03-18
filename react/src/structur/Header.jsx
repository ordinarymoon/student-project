import photo  from '../assets/phtos/logo.png'
import {Link} from 'react-router-dom'
import '../style.css/global.css'
function Hello() {
    return(
        <>
        <header >
            <img src={photo} alt="" />
            <Link  to={'/login'}>Login</Link>
        </header>
        </>
    )
}
export default Hello