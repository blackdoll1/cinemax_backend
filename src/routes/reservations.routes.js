const router = require('express').Router();
const {
  create,
  getAll,
  getById,
  cancel,
} = require('../controllers/reservations.controller');

// GET  /api/reservations     → toutes les réservations
// POST /api/reservations     → créer une réservation
router.route('/').get(getAll).post(create);

// GET    /api/reservations/:id  → une réservation
// DELETE /api/reservations/:id  → annuler une réservation
router.route('/:id').get(getById).delete(cancel);

module.exports = router;
