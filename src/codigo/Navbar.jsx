import "./Navbar.css"
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="nav">
        <h3 className="titulo">Portafolio de Dereck</h3>
        <div className="enlaces">
            <a href="#">Proyectos</a>
            <a href="#">Sobre mi</a>
            <a href="#">Contacto</a>
            <Link to="/login" >Login</Link>
            <Link to="/registro" >Registro</Link>
            <Link to="/dashboard" >Dashboard</Link>
        </div>
    </div>
  )
}

export default Navbar