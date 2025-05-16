import axios from 'axios';

import DatabaseAPI from './DatabaseAPI';
import Tables from './Global';

const api = axios.create({
  baseURL: 'http://localhost:8000/users',
});

const initAuth = () => {
  const token = localStorage.getItem('access_token');
  if (token) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  }
};
initAuth();



export const loginUser = async (email, password) => {
  try {
    const params = new URLSearchParams();
    params.append('username', email);
    params.append('password', password);

    const { data } = await api.post('/login', params, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });

    const { access_token } = data;
    if (!access_token) {
      throw new Error('No se recibió token');
    }

    localStorage.setItem('access_token', access_token);
    api.defaults.headers.common['Authorization'] = `Bearer ${access_token}`;

    await saveUserData(email);

    return access_token;

  } catch (err) {
    const msg = err.response?.data?.detail || err.message;
    throw new Error(msg);
  }
};


const saveUserData = async (emailUser) => {
  try {
    const res = await fetch(`http://localhost:8000/users/by-email/${emailUser}`);
    
    if (!res.ok) {
      throw new Error('Usuario no encontrado');
    }

    const matchedUser = await res.json();
    localStorage.setItem('userData', JSON.stringify(matchedUser));
    return matchedUser;
  } catch (err) {
    console.error('Error en saveUserData:', err.message);
    return null;
  }
};




export const logoutUser = () => {
  localStorage.removeItem('access_token');
  localStorage.removeItem('userData');
  delete api.defaults.headers.common['Authorization'];
};


export const isAuthenticated = () => {
  return Boolean(localStorage.getItem('access_token'));
};

export const getUserLoggedData = () => {
  const data = localStorage.getItem('userData');
  return data ? JSON.parse(data) : null;
};

