import React from 'react'
import '../styles/Pages/Login.scss'

export const Login = () => {
  return (
    <div className='login-card'>
        <h1>LOGO</h1>
        <form action="">
            <input type="text" placeholder='Usuario' />
            <input type="password" placeholder='Contraseña' />
            <button type="submit">Iniciar Sesión</button>
        </form>
    </div>
  )
}

export default Login