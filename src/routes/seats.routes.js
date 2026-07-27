const router  = require('express').Router();
const Seat    = require('../models/Seat');

// GET /api/seats/:showtimeId → sièges occupés d'une séance
router.get('/:showtimeId', async (req, res, next) => {
  try {
    const seats = await Seat.find({
      showtimeId: req.params.showtimeId,
      isTaken: true,
    });

    // Retourne un objet { "A1": true, "H3": true, ... }
    const takenMap = {};
    seats.forEach((s) => { takenMap[s.seatId] = true; });

    res.json({ success: true, data: takenMap });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
