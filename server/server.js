import 'dotenv/config'; // Line 1: loads GEMINI_API_KEY from .env
import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import aiRoutes from './routes/aiRoutes.js'; // Import our new AI router

const app = express();
const PORT = process.env.PORT || 5000;

// 1. Dynamic CORS: allows localhost in dev + Vercel domain in production
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());

app.use(
  cors({
    origin: (origin, cb) => {
      if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
      cb(new Error('Origin blocked by CORS_ORIGINS'));
    },
  })
);

// Parser automatiquement le corps JSON des requêtes POST
app.use(express.json());

// 2. Readiness probe checked by Render on every deployment
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: process.env.MONGO_URI ? 'connecting' : 'memory-demo',
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

// 3. Routes d'authentification : POST /api/user/login
app.use('/api/user', authRoutes);

// 4. AI Router (/draft & /summarize)
app.use('/api/ai', aiRoutes);

// Base d'articles initiale (simulant MongoDB)
let articles = [
  {
    id: 1,
    titre: 'L’essor du MERN Stack en 2026',
    auteur: 'Dr. Gueddes',
    categorie: 'Architecture',
    contenu:
      'Le couplage de Node.js, Express, MongoDB et React permet de construire des applications Single-Page réactives et modulaires.',
  },
  {
    id: 2,
    titre: 'Sécurité Stateless avec JWT',
    auteur: 'Ing. Slim',
    categorie: 'Cybersécurité',
    contenu:
      'Les jetons signés cryptographiquement remplacent les sessions serveur en mémoire et facilitent la montée en charge.',
  },
  {
    id: 3,
    titre: 'Flux Unidirectionnel Redux Toolkit',
    auteur: 'Dr. Gueddes',
    categorie: 'Front-End',
    contenu:
      'Utilisation conjointe de createSlice et Immer pour garantir des mises à jour d’état prédictibles et traçables.',
  },
  {
    id: 4,
    titre: 'Communication Asynchrone avec Axios',
    auteur: 'Dr. Gueddes',
    categorie: 'Back-End',
    contenu:
      'Une instance Axios centralisée simplifie les appels HTTP GET, POST et DELETE entre React Router et Express.',
  },
];

// GET /api/articles : récupérer tous les articles
app.get('/api/articles', (req, res) => {
  res.status(200).json(articles);
});

// GET /api/articles/:id : récupérer un article par son ID
app.get('/api/articles/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const article = articles.find((a) => a.id === id);

  if (!article) {
    return res.status(404).json({
      message: 'Article introuvable sur le serveur.',
    });
  }

  res.status(200).json(article);
});

// POST /api/articles : ajouter un nouvel article
app.post('/api/articles', (req, res) => {
  const { titre, categorie, contenu, auteur } = req.body;

  if (!titre || !contenu) {
    return res.status(400).json({
      message: 'Le titre et le contenu sont obligatoires.',
    });
  }

  const nouvelArticle = {
    id: Date.now(),
    titre,
    categorie: categorie || 'Architecture',
    auteur: auteur || 'Étudiant Polytechnique',
    contenu,
  };

  articles = [nouvelArticle, ...articles];

  res.status(201).json(nouvelArticle);
});

// DELETE /api/articles/:id : supprimer un article
app.delete('/api/articles/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);

  const articleExiste = articles.some((a) => a.id === id);

  if (!articleExiste) {
    return res.status(404).json({
      message: 'Article introuvable.',
    });
  }

  articles = articles.filter((a) => a.id !== id);

  res.status(200).json({
    message: 'Article supprimé avec succès.',
    id,
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(
    `[API Express + CORS] Serveur actif sur http://localhost:${PORT}/api/articles`
  );
});