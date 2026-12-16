import "./Principal.css"
import anonimo from "../assets/anonimo.png"

const Principal = () => {
  return (
    <div className="principalsito">
        <img src={anonimo} alt="autor" className="img_autor" />
        <div className="parrafo">
            <h3>Hola, soy dereck ortiz y me gusta programar</h3>
            <h3>me gusta mucho el arroz, lo adoro de echo.</h3>
            <h3>VIVA EL THRASH CSM \m/</h3>
        </div>
    </div>
  )
}

export default Principal