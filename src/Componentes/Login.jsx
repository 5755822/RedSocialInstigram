import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [datos, setDatos] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setDatos({
      ...datos,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // REQUISITO 4.5
    localStorage.setItem('userSession', JSON.stringify(datos));
    
    alert('¡Sesión iniciada con éxito!');
    // IMPORTANTE: Esto te manda a la red social
    navigate('/home'); 
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#f0f2f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '10px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        textAlign: 'center',
        width: '350px'
      }}>
        <h1 style={{ color: '#1877f2', marginBottom: '20px' }}>RedSocial</h1>
        <form onSubmit={handleSubmit}>
          <input 
            type="email" 
            name="email" 
            placeholder="Correo electrónico" 
            onChange={handleInputChange} 
            style={{
              width: '100%',
              padding: '12px',
              margin: '10px 0',
              borderRadius: '6px',
              border: '1px solid #dddfe2',
              boxSizing: 'border-box'
            }}
            required 
          />
          <input 
            type="password" 
            name="password" 
            placeholder="Contraseña" 
            onChange={handleInputChange} 
            style={{
              width: '100%',
              padding: '12px',
              margin: '10px 0',
              borderRadius: '6px',
              border: '1px solid #dddfe2',
              boxSizing: 'border-box'
            }}
            required 
          />
          <button type="submit" style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#1877f2',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '10px'
          }}>
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;