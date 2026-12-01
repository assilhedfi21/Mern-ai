import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import api from '../services/api';
import { loginSuccess } from '../redux/authSlice';

export default function Login() {
  const [email, setEmail] = useState('etudiant@polytecsousse.tn');
  const [password, setPassword] = useState('mern2026');
  const [erreur, setErreur] = useState('');
  const [chargement, setChargement] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  // Si déjà connecté, rediriger vers les articles
  if (user) {
    navigate('/articles');
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setErreur('');
      setChargement(true);

      const res = await api.post('/user/login', {
        email,
        password,
      });

      // Envoie { token, user } au reducer authSlice
      dispatch(
        loginSuccess({
          token: res.data.token,
          user: res.data.user,
        })
      );

      navigate('/articles');
    } catch (err) {
      setErreur(
        err.response?.data?.message || 'Identifiants invalides.'
      );
    } finally {
      setChargement(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: '420px',
        margin: '40px auto',
        background: 'white',
        padding: '26px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
      }}
    >
      <h2 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>
        Connexion
      </h2>

      {erreur && (
        <p
          style={{
            background: '#fef2f2',
            color: '#b91c1c',
            padding: '10px',
            borderRadius: '6px',
            marginBottom: '12px',
          }}
        >
          {erreur}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div>
          <label
            style={{
              display: 'block',
              fontWeight: 'bold',
              fontSize: '0.85rem',
              marginBottom: '4px',
            }}
          >
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
            }}
          />
        </div>

        <div>
          <label
            style={{
              display: 'block',
              fontWeight: 'bold',
              fontSize: '0.85rem',
              marginBottom: '4px',
            }}
          >
            Mot de passe
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
            }}
          />
        </div>

        <button type="submit" className="btn-primary" disabled={chargement}>
          {chargement ? 'Connexion...' : 'Se connecter'}
        </button>
      </form>

    </div>
  );
}
