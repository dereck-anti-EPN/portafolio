import "./Reg.css"

const Registro = () => {
  return (
    <div>
      <h3 className="regLetra">Cree cuenta</h3>
        <form className="regCuadro" action="">
          <h4 className="regLetra1">Correo</h4>
          <input type="email" placeholder="Correo" className="inpCorreo"/>
          <h4 className="regLetra1">Contraseña</h4>
          <input type="password" placeholder="Contraseña" className="inpContra"/>
          <button className="btnReg">Enviar</button>
        </form>
    </div>
  )
}

export default Registro