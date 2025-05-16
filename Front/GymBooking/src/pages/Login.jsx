import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Dumbbell, Mail, Lock } from 'lucide-react';
import { loginUser, isAuthenticated } from '../manager/UserController';
import '../styles/Pages/Login.scss';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated()) {
      navigate('/admin/profile', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await loginUser(email, password);
      window.location.href = '/admin/profile';
    } catch (err) {
      setError(err.response?.data?.detail || 'Credenciales inválidas');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <Dumbbell size={48} strokeWidth={2} />
          <h1>GYM MASTER</h1>
          <p className="subtitle">Accede a tu espacio de entrenamiento</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-group icon-input">
            <Mail size={20} className="input-icon" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Correo electrónico"
              required
            />
          </div>
          <div className="input-group icon-input">
            <Lock size={20} className="input-icon" />
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Contraseña"
              required
            />
          </div>
          <button type="submit" className="button button-primary">Entrar</button>
          {error && <div className="login-error">{error}</div>}
        </form>

        <div className="login-footer">
          <p>¿Tienes dudas? <Link to="/contacto">Contáctanos</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
