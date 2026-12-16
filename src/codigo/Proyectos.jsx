import "./Proyectos.css"
import nul from "../assets/null.png"

const Proyectos = () => {
  return (
    <div className="barrita">
      <section className="la_barra">
        <h3 className="barrita_titulo">Proyectos</h3>
      </section>
      <section className="cajas">
        <section className="caja1">
          <h4 className="titulo1">Proyecto 1</h4>
          <img src={nul} alt="foto del proyecto" className="img1"/>
          <h5 className="descripcion1">proyecto en desarrollo y esta es su descripcion</h5>
        </section>
        <section className="caja2">
          <h4 className="titulo2">Proyecto 2</h4>
          <img src={nul} alt="foto del proyecto" className="img2"/>
          <h5 className="descripcion2">proyecto en desarrollo y esta es su descripcion</h5>
        </section>
      </section>
      
    </div>
  )
}

export default Proyectos
