require('dotenv').config();
const mongoose = require('mongoose');

const app = require('./app');

const PORT      = process.env.PORT      || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Connexion MongoDB puis démarrage du serveur
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅  MongoDB connecté');
    app.listen(PORT, () => {
      console.log(`🚀  CINÉMAX API démarrée sur http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌  Erreur MongoDB :', err.message);
    process.exit(1);
  });
