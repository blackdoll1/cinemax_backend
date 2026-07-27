const express    = require('express');
const cors       = require('cors');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// ── Middlewares globaux ───────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());

// ── Route de santé ────────────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ message: '🎬 CINÉMAX API opérationnelle', version: '1.0.0' });
});

// ── Routes de l'API ───────────────────────────────────────────────────────────
app.use('/api/films',        require('./routes/films.routes'));
app.use('/api/showtimes',    require('./routes/showtimes.routes'));
app.use('/api/reservations', require('./routes/reservations.routes'));
app.use('/api/seats',        require('./routes/seats.routes'));

// ── Gestionnaire d'erreurs (doit être en dernier) ─────────────────────────────
app.use(errorHandler);

module.exports = app;
