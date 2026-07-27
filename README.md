# CINÉMAX — API Backend

API REST développée avec **Express.js** + **MongoDB (Mongoose)**.

## Installation

```bash
npm install
```

## Variables d'environnement

Créer un fichier `.env` à la racine :

```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/cinemax
FRONTEND_URL=http://localhost:5173
```

## Lancer le serveur

```bash
# Développement (avec rechargement auto)
npm run dev

# Production
npm start
```

## Peupler la base de données

```bash
node src/seed.js
```

---

## Documentation des routes

### Base URL
- Local : `http://localhost:5000`
- Production : `https://cinemax-api.onrender.com`

---

### 🎬 Films — `/api/films`

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/films` | Tous les films |
| GET | `/api/films?status=now-showing` | Filtrer par statut |
| GET | `/api/films?genre=Action` | Filtrer par genre |
| GET | `/api/films/:id` | Un film par ID |
| POST | `/api/films` | Créer un film |
| PUT | `/api/films/:id` | Modifier un film |
| DELETE | `/api/films/:id` | Supprimer un film |

**Exemple GET /api/films?status=now-showing**
```json
{
  "success": true,
  "count": 12,
  "data": [
    {
      "_id": "664f...",
      "title": "Cyber Warriors",
      "genre": "Action, Science-Fiction",
      "duration": 142,
      "rating": 8.5,
      "status": "now-showing"
    }
  ]
}
```

**Exemple POST /api/films**
```json
// Body
{
  "title": "Nouveau Film",
  "genre": "Action",
  "duration": 120,
  "rating": 7.5,
  "director": "Nom Réalisateur",
  "status": "now-showing"
}
```

---

### 🎟️ Séances — `/api/showtimes`

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/showtimes` | Toutes les séances |
| GET | `/api/showtimes/film/:filmId` | Séances d'un film |
| GET | `/api/showtimes/:id` | Une séance |
| POST | `/api/showtimes` | Créer une séance |
| PUT | `/api/showtimes/:id` | Modifier une séance |
| DELETE | `/api/showtimes/:id` | Supprimer une séance |

**Exemple GET /api/showtimes/film/:filmId**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "665a...",
      "filmId": "664f...",
      "date": "2026-04-16",
      "time": "20:45",
      "room": "Salle 1",
      "price": 14.00,
      "availableSeats": 22
    }
  ]
}
```

---

### 📋 Réservations — `/api/reservations`

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/reservations` | Toutes les réservations |
| GET | `/api/reservations/:id` | Une réservation |
| POST | `/api/reservations` | Créer une réservation |
| DELETE | `/api/reservations/:id` | Annuler une réservation |

**Exemple POST /api/reservations**
```json
// Body
{
  "filmId": "664f...",
  "showtimeId": "665a...",
  "seats": [
    { "seatId": "D6", "type": "standard", "price": 14.00 },
    { "seatId": "H2", "type": "vip",      "price": 18.00 }
  ],
  "totalPrice": 32.00
}

// Réponse 201
{
  "success": true,
  "data": {
    "_id": "666b...",
    "filmId": "664f...",
    "showtimeId": "665a...",
    "seats": [...],
    "totalPrice": 32.00,
    "status": "confirmed",
    "createdAt": "2026-04-16T20:30:00.000Z"
  }
}
```

---

### 💺 Sièges — `/api/seats`

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/api/seats/:showtimeId` | Sièges occupés d'une séance |

**Exemple GET /api/seats/:showtimeId**
```json
{
  "success": true,
  "data": {
    "A2": true,
    "C5": true,
    "H3": true
  }
}
```
