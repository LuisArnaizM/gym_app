import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser, isAuthenticated } from '../manager/UserController'
import '../styles/Pages/Login.scss'

export const Login = () => {

  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/admin/dashboard', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginUser(email, password);
      window.location.href = '/admin/dashboard';
      //navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.detail || 'Credenciales inválidas');
    }
  };

  return (
    <div className='login-card'>
        <h1>LOGO</h1>
        <form onSubmit={handleSubmit}>
            <input 
              type="email" 
              value={email}  
              onChange={e => setEmail(e.target.value)} 
              placeholder='Usuario' 
              required 
            />

            <input 
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder='Contraseña' 
              required
            />

            <button className='button button-primary' type="submit">Iniciar Sesión</button>
        </form>
        {error && <p className="error">{error}</p>}
    </div>
  )
}

export default Login