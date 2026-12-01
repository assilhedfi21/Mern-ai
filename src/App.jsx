import React from 'react';
import { Routes, Route } from 'react-router-dom';

import RootLayout from './layouts/RootLayout';

import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import Login from './pages/Login';
import NotFound from './pages/NotFound';

import ProtectedRoute from './components/ProtectedRoute';

export default function App() {
  return (
    <Routes>
      {/* Layout principal */}
      <Route path="/" element={<RootLayout />}>

        {/* Page d'accueil */}
        <Route index element={<Accueil />} />

        {/* Liste des articles */}
        <Route path="articles" element={<ArticleList />} />

        {/* Détail d'un article */}
        <Route path="articles/:id" element={<ArticleDetail />} />

        {/* Création d'un article : route protégée */}
        <Route
          path="nouveau"
          element={
            <ProtectedRoute>
              <ArticleCreate />
            </ProtectedRoute>
          }
        />

        {/* Authentification */}
        <Route path="login" element={<Login />} />

        {/* Page introuvable */}
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  );
}