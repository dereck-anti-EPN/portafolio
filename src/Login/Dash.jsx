import { Link } from "react-router-dom";
import "./Dash.css"

const Dashboard = () => {

  return (
    <main className="dash-contenedor">
      <section className="dash-grid">
        <article className="dash-card">
          <h2 className="dash-card-titulo">Página principal</h2>
          <p className="dash-card-texto">Vuelve al inicio del portafolio y revisa tus proyectos.</p>
          <Link to=".." className="dash-link">
            Ir al inicio
          </Link>
        </article>

        <article className="dash-card">
          <h2 className="dash-card-titulo">Login</h2>
          <p className="dash-card-texto">Accede o cambia de cuenta desde el formulario de inicio de sesión.</p>
          <Link to="/login" className="dash-link">
            Ir a Login
          </Link>
        </article>

        <article className="dash-card">
          <h2 className="dash-card-titulo">Registro</h2>
          <p className="dash-card-texto">Crea una cuenta nueva para habilitar el acceso al panel.</p>
          <Link to="/registro" className="dash-link">
            Ir a Registro
          </Link>
        </article>
      </section>
    </main>
  );
};

export default Dashboard;