import "./Cuadro.css"

const Cuadro = () => {
  return (
    <div>
      <h2>Inicie sesion</h2>
        <form action="" className='cuadrito'>
            <h3 className="cuadroLetra">Correo</h3>
            <input className="escritura" type="email" placeholder='Correo'/>
            <h3 className="cuadroLetra">Contraseña</h3>
            <input className="escritura" type="password" placeholder='Contraseña'/>
            <button type='submit' className='btnCuadro'>Entrar</button>
        </form>
    </div>
  )
}

export default Cuadro