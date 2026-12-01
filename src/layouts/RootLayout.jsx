import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function RootLayout() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Écrit une seule fois pour toutes les routes enfants */}
      <Navbar />

      <main
        className="container"
        style={{
          flex: 1,
          padding: '28px 16px',
        }}
      >
        {/* React Router injecte ici les composants des routes enfants */}
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}