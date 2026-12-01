
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

export default function ArticleDetail() {
  // Récupérer l'id depuis l'URL
  const { id } = useParams();
  const navigate = useNavigate();

  // Utilisateur connecté (pour afficher ou non le bouton Supprimer)
  const user = useSelector((state) => state.auth.user);

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [synthese, setSynthese] = useState(null);
  const [loadingAI, setLoadingAI] = useState(false);

  // Résumer l'article via POST /api/ai/summarize (JSON structuré)
  const handleResumer = async () => {
    try {
      setLoadingAI(true);
      const res = await api.post('/ai/summarize', {
        titre: article.titre,
        contenu: article.contenu,
      });

      // { points: [string, string, string], tempsLecture: number }
      setSynthese(res.data);
    } catch (err) {
      alert(
        err.response?.data?.message || 'Erreur du résumé Gemini.'
      );
    } finally {
      setLoadingAI(false);
    }
  };

  // Charger l'article depuis Express
  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);
        setArticle(res.data);
      } catch (err) {
        setArticle(null);
      } finally {
        setLoading(false);
      }
    }

    fetchOne();
  }, [id]);

  // Supprimer l'article
  const handleDelete = async () => {
    if (window.confirm('Voulez-vous vraiment supprimer cet article ?')) {
      try {
        await api.delete(`/articles/${id}`);
        navigate('/articles');
      } catch (err) {
        alert('Erreur lors de la suppression.');
      }
    }
  };

  // Afficher le chargement
  if (loading) {
    return <p>Chargement de l'article...</p>;
  }

  // Si l'article n'existe pas
  if (!article) {
    return (
      <div
        style={{
          background: '#fef2f2',
          padding: '20px',
          borderRadius: '8px',
          color: '#b91c1c',
        }}
      >
        <h3>Article #{id} introuvable.</h3>
        <Link
          to="/articles"
          style={{
            color: '#CA38D4',
            display: 'inline-block',
            marginTop: '10px',
          }}
        >
          ← Retour au catalogue
        </Link>
      </div>
    );
  }

  // Afficher les détails de l'article
  return (
    <article
      style={{
        background: 'white',
        padding: '28px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
      }}
    >
      <span className="badge">{article.categorie}</span>

      <h1
        style={{
          fontSize: '1.8rem',
          margin: '12px 0 8px',
        }}
      >
        {article.titre}
      </h1>

      <p style={{ color: '#64748b', marginBottom: '20px' }}>
        Par <strong>{article.auteur}</strong> • ID #{article.id}
      </p>

      <p style={{ lineHeight: 1.7, color: '#1e293b' }}>
        {article.contenu}
      </p>

      {/* Panneau Gemini : résumé structuré en 3 points clés */}
      <div style={{ marginTop: '20px' }}>
        <button
          type="button"
          onClick={handleResumer}
          disabled={loadingAI}
          style={{
            padding: '10px 15px',
            borderRadius: '6px',
            border: 'none',
            cursor: loadingAI ? 'not-allowed' : 'pointer',
            background: loadingAI ? '#9ca3af' : '#059669',
            color: 'white',
            fontWeight: '600',
          }}
        >
          {loadingAI ? 'Analyzing...' : 'Summarize in 3 Key Points'}
        </button>

        {synthese && (
          <div
            style={{
              background: '#ecfdf5',
              border: '1px solid #a7f3d0',
              borderRadius: '8px',
              padding: '16px',
              marginTop: '14px',
            }}
          >
            <p style={{ fontWeight: 'bold', color: '#065f46' }}>
              Synthèse IA — Temps de lecture estimé : {synthese.tempsLecture} min
            </p>
            <ul style={{ paddingLeft: '20px', lineHeight: 1.8, color: '#064e3b' }}>
              {synthese.points.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div
        style={{
          marginTop: '24px',
          paddingTop: '14px',
          borderTop: '1px solid #e2e8f0',
          display: 'flex',
          gap: '12px',
          alignItems: 'center',
        }}
      >
        <Link
          to="/articles"
          style={{
            color: '#A90087',
            fontWeight: '600',
            textDecoration: 'none',
          }}
        >
          ← Retour à la liste
        </Link>

        {/* Bouton Supprimer visible uniquement si l'utilisateur est connecté */}
        {user && (
          <button
            onClick={handleDelete}
            style={{
              background: '#dc2626',
              color: 'white',
              padding: '10px 15px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            🗑 Supprimer
          </button>
        )}
      </div>
    </article>
  );
}
