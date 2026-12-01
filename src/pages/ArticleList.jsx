
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  // 1. Déclarer les états
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // État du filtre
  const [categorieActive, setCategorieActive] = useState('Tous');

  // 2. Charger les articles depuis Express
  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);

        const res = await api.get('/articles');

        setArticles(res.data);
      } catch (err) {
        setError('Impossible de contacter le serveur Express (port 5000).');
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);

  // 3. Filtrer les articles par catégorie
  const articlesFiltres = articles.filter((article) => {
    return (
      categorieActive === 'Tous' ||
      article.categorie === categorieActive
    );
  });

  // 4. Affichage du chargement
  if (loading) {
    return <p>Chargement des articles depuis Express...</p>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Erreur : {error}</div>;
  }

  // 5. Affichage des articles et des filtres
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <h2 style={{ fontSize: '1.7rem', fontWeight: 'bold' }}>
          Catalogue des Articles ({articlesFiltres.length})
        </h2>

        <Link to="/nouveau" className="btn-primary">
          + Nouvel Article
        </Link>
      </div>

      {/* Boutons de filtrage */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '20px',
        }}
      >
        {['Tous', 'Architecture', 'Front-End', 'Back-End'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategorieActive(cat)}
            style={{
              padding: '8px 15px',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              background:
                categorieActive === cat ? '#CA38D4' : '#e2e8f0',
              color: categorieActive === cat ? 'white' : '#1e293b',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Liste filtrée */}
      <div className="card-grid">
        {articlesFiltres.map((article) => (
          <div key={article.id} className="card">
            <div>
              <span className="badge">{article.categorie}</span>

              <h3
                style={{
                  fontSize: '1.2rem',
                  margin: '10px 0 6px',
                }}
              >
                {article.titre}
              </h3>

              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>
                Auteur : {article.auteur}
              </p>

              <p style={{ marginTop: '10px', color: '#334155' }}>
                {article.contenu}
              </p>
            </div>

            <div
              style={{
                marginTop: '16px',
                paddingTop: '12px',
                borderTop: '1px solid #f1f5f9',
              }}
            >
              <Link
                to={`/articles/${article.id}`}
                style={{
                  color: '#CA38D4',
                  fontWeight: '600',
                  textDecoration: 'none',
                }}
              >
                Lire le détail →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {articlesFiltres.length === 0 && (
        <p style={{ textAlign: 'center', marginTop: '20px' }}>
          Aucun article dans cette catégorie.
        </p>
      )}
    </div>
  );
}
