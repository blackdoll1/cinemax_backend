/**
 * seed.js — Peuple MongoDB avec les 28 films et 41 séances de CINÉMAX
 * Utilisation : node src/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Film     = require('./models/Film');
const Showtime = require('./models/Showtime');

const FILMS_DATA = [
  { title:'Cyber Warriors',       description:"Dans un futur dystopique, des hackers rebelles arrêtent une IA maléfique.", genre:'Action, Science-Fiction', duration:142, rating:8.5, posterUrl:'https://images.unsplash.com/photo-1761948245185-fc300ad20316?w=600&q=80', releaseDate:'2026-04-10', director:'Emma Chen',       cast:['Alex Morgan','Sofia Rodriguez'], status:'now-showing' },
  { title:'Galaxie Perdue',       description:"Des explorateurs découvrent une planète mystérieuse aux secrets bouleversants.", genre:'Science-Fiction, Aventure', duration:156, rating:9.1, posterUrl:'https://images.unsplash.com/photo-1519810755548-39cd217da494?w=600&q=80', releaseDate:'2026-03-28', director:'Marcus Johnson',  cast:['Rachel Green','David Kim'],       status:'now-showing' },
  { title:'Amour à Paris',        description:"Deux étrangers se rencontrent par hasard à Paris et découvrent l'amour.", genre:'Comédie, Romance',          duration:108, rating:7.8, posterUrl:'https://images.unsplash.com/photo-1573492306465-c19c59eacdd9?w=600&q=80', releaseDate:'2026-04-14', director:'Sophie Dubois',   cast:['Pierre Laurent','Amélie Bernard'], status:'now-showing' },
  { title:'La Maison des Ombres', description:"Une famille emménage dans une ancienne demeure aux secrets terrifiants.",   genre:'Horreur, Thriller',         duration:118, rating:7.2, posterUrl:'https://images.unsplash.com/photo-1769321309399-38d9eda18370?w=600&q=80', releaseDate:'2026-04-12', director:'Robert Black',    cast:['Jennifer White','Michael Dark'],   status:'now-showing' },
  { title:'Les Aventures de Luna',description:"Une jeune fille communique avec les animaux pour sauver la forêt enchantée.", genre:'Animation, Famille',      duration:95,  rating:8.9, posterUrl:'https://images.unsplash.com/photo-1773353681034-3736f0fde648?w=600&q=80', releaseDate:'2026-04-08', director:'Lisa Anderson',   cast:['Voix: Emma Stone'],               status:'now-showing' },
  { title:'Le Dernier Voyage',    description:"Un explorateur solitaire part en quête d'une civilisation perdue.",         genre:'Aventure, Drame',           duration:168, rating:8.7, posterUrl:'https://images.unsplash.com/photo-1761948245703-cbf27a3e7502?w=600&q=80', releaseDate:'2026-04-05', director:'Christopher Evans',cast:['Michael Harrison','Elena Torres'], status:'now-showing' },
  { title:'Enquête Mortelle',     description:"Une détective traque un tueur en série qui laisse des énigmes complexes.",   genre:'Thriller, Mystère',         duration:134, rating:8.3, posterUrl:'https://images.unsplash.com/photo-1765510296004-614b6cc204da?w=600&q=80', releaseDate:'2026-04-01', director:'Amanda Cross',    cast:['Sarah Mitchell','Daniel Brooks'],  status:'now-showing' },
  { title:'Royaume des Ténèbres', description:"Un guerrier doit unir les royaumes contre une force démoniaque ancestrale.", genre:'Fantasy, Action',           duration:145, rating:7.9, posterUrl:'https://images.unsplash.com/photo-1769847780887-dc6f4380621e?w=600&q=80', releaseDate:'2026-04-03', director:'Peter Jackson Jr.',cast:['Henry Cavill','Emilia Clarke'],    status:'now-showing' },
  { title:"Les Gardiens de l'Univers", description:"Des super-héros s'unissent pour empêcher la destruction de dimensions parallèles.", genre:'Action, Super-Héros', duration:152, rating:8.8, posterUrl:'https://images.unsplash.com/photo-1650568922476-7e5aa8ed62b1?w=600&q=80', releaseDate:'2026-03-25', director:'Ryan Coogler',    cast:['Chris Pratt','Zoe Saldana'],      status:'now-showing' },
  { title:"L'Énigme du Passé",   description:"Un complot gouvernemental vieux de 50 ans refait surface.",                  genre:'Mystère, Drame',            duration:128, rating:7.6, posterUrl:'https://images.unsplash.com/photo-1595148536782-858b8c4312eb?w=600&q=80', releaseDate:'2026-04-07', director:'David Fincher',   cast:['Rooney Mara','Jake Gyllenhaal'],  status:'now-showing' },
  { title:'Le Réseau',           description:"Un hacker découvre une conspiration mondiale et doit exposer la vérité.",     genre:'Thriller, Crime',           duration:115, rating:7.4, posterUrl:'https://images.unsplash.com/photo-1769397830996-c0e1a18c0a87?w=600&q=80', releaseDate:'2026-04-11', director:'Sam Esmail',      cast:['Rami Malek','Christian Slater'],  status:'now-showing' },
  { title:'Symphonie Éternelle', description:"Un compositeur de génie surmonte l'adversité pour créer son chef-d'œuvre.",  genre:'Musical, Biographie',       duration:140, rating:8.1, posterUrl:'https://images.unsplash.com/photo-1756412955475-7e1ed16869af?w=600&q=80', releaseDate:'2026-04-09', director:'Damien Chazelle', cast:['Timothée Chalamet','Saoirse Ronan'], status:'now-showing' },
  { title:'Eclipse Cosmique',    description:"Une mission spatiale désespérée pour sauver l'humanité du soleil mourant.",   genre:'Science-Fiction, Drame',    duration:163, rating:8.6, posterUrl:'https://images.unsplash.com/photo-1614642264762-d0a3b8bf3700?w=600&q=80', releaseDate:'2026-05-15', director:'Denis Villeneuve',cast:['Oscar Isaac','Rebecca Ferguson'],  status:'coming-soon' },
  { title:'Rires et Chaos',      description:"Trois amis pour un week-end qui tourne au désastre hilarant.",               genre:'Comédie',                   duration:98,  rating:7.3, posterUrl:'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=600&q=80', releaseDate:'2026-05-22', director:'Judd Apatow',    cast:['Seth Rogen','Jonah Hill'],        status:'coming-soon' },
  { title:"L'Esprit de la Forêt",description:"Des créatures magiques protègent leur monde contre l'industrialisation.",    genre:'Animation, Aventure',       duration:102, rating:8.4, posterUrl:'https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?w=600&q=80', releaseDate:'2026-06-05', director:'Hayao Miyazaki', cast:['Voix: Tom Hanks'],                status:'coming-soon' },
  { title:'Terres Sauvages',     description:"Un documentaire sur les dernières régions sauvages de la Terre.",             genre:'Documentaire, Nature',      duration:89,  rating:9.0, posterUrl:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80', releaseDate:'2026-05-28', director:'Werner Herzog',   cast:['Narrateur: David Attenborough'],  status:'coming-soon' },
  { title:'Révolution Silencieuse',description:"Des femmes changent le cours de l'histoire dans les années 1960.",         genre:'Drame, Histoire',           duration:136, rating:8.2, posterUrl:'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&q=80', releaseDate:'2026-06-12', director:'Greta Gerwig',   cast:['Margot Robbie','Saoirse Ronan'],  status:'coming-soon' },
  { title:'Course Infernale',    description:"Dans un futur post-apo, les courses mortelles sont le seul divertissement.", genre:'Action, Science-Fiction',    duration:125, rating:7.7, posterUrl:'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80', releaseDate:'2026-06-19', director:'George Miller',  cast:['Charlize Theron','Tom Hardy'],    status:'coming-soon' },
  { title:'Le Pacte Maudit',    description:"Un livre ancien libère une malédiction terrifiante. Horreur psychologique.",   genre:'Horreur, Surnaturel',       duration:112, rating:7.1, posterUrl:'https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=600&q=80', releaseDate:'2026-06-26', director:'Ari Aster',      cast:['Florence Pugh','Jack Reynor'],    status:'coming-soon' },
  { title:'Destins Croisés',    description:"Cinq histoires d'amour à travers différentes époques et cultures.",            genre:'Romance, Drame',            duration:148, rating:8.0, posterUrl:'https://images.unsplash.com/photo-1516589091380-5d8e87df6999?w=600&q=80', releaseDate:'2026-07-03', director:'Luca Guadagnino',cast:['Timothée Chalamet','Zendaya'],    status:'coming-soon' },
  { title:'Chroniques Interstellaires',description:"Saga épique suivant des générations de voyageurs spatiaux.",           genre:'Science-Fiction, Épique',   duration:180, rating:0,   posterUrl:'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80', releaseDate:'2026-12-25', director:'Christopher Nolan',cast:['Matthew McConaughey'],            status:'in-production' },
  { title:'Le Dernier Samouraï: Origines',description:"Préquelle explorant les origines du code des samouraïs.",          genre:'Action, Historique',        duration:155, rating:0,   posterUrl:'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=600&q=80', releaseDate:'2027-01-15', director:'Takashi Miike',  cast:['Ken Watanabe'],                   status:'in-production' },
  { title:'Dragons de Feu',     description:"Une dresseuse prévient la guerre entre dragons et humains.",                   genre:'Fantasy, Aventure',         duration:138, rating:0,   posterUrl:'https://images.unsplash.com/photo-1496065187959-7f07b8353c55?w=600&q=80', releaseDate:'2027-02-12', director:'Guillermo del Toro',cast:['Millie Bobby Brown'],             status:'in-production' },
  { title:'Échos du Silence',   description:"Un thriller sur une femme qui perd l'ouïe, révélant des secrets enfouis.",    genre:'Thriller, Drame',           duration:105, rating:0,   posterUrl:'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&q=80', releaseDate:'2027-03-05', director:'Yorgos Lanthimos',cast:['Emma Stone','Willem Dafoe'],      status:'in-production' },
  { title:'Odyssée Océanique',  description:"Animation sur les créatures marines face au changement climatique.",           genre:'Animation, Aventure',       duration:92,  rating:0,   posterUrl:'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80', releaseDate:'2027-04-02', director:'Brad Bird',       cast:['Voix: Idris Elba'],               status:'in-production' },
  { title:'Le Roi Oublié',     description:"Biopic sur un monarque africain visionnaire du 15ème siècle.",                  genre:'Biographie, Drame',         duration:165, rating:0,   posterUrl:'https://images.unsplash.com/photo-1504805572947-34fad45aed93?w=600&q=80', releaseDate:'2027-05-20', director:'Steve McQueen',   cast:['John Boyega','Viola Davis'],      status:'in-production' },
  { title:'Mélodies Interdites',description:"Musiciens underground qui défient la censure dans un régime autoritaire.",     genre:'Musical, Comédie',          duration:128, rating:0,   posterUrl:'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80', releaseDate:'2027-06-18', director:'Lin-Manuel Miranda',cast:['Andrew Garfield'],                status:'in-production' },
  { title:'La Vérité du Mensonge',description:"Un avocat découvre que son succès judiciaire repose sur une manipulation.", genre:'Drame, Crime',              duration:142, rating:0,   posterUrl:'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&q=80', releaseDate:'2027-07-25', director:'Aaron Sorkin',    cast:['Michael B. Jordan','Laura Dern'], status:'in-production' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅  MongoDB connecté');

    // Nettoyer les collections existantes
    await Film.deleteMany({});
    await Showtime.deleteMany({});
    console.log('🗑️   Collections vidées');

    // Insérer les films
    const films = await Film.insertMany(FILMS_DATA);
    console.log(`🎬  ${films.length} films insérés`);

    // Créer les séances pour les 12 films à l'affiche
    const nowShowing = films.filter(f => f.status === 'now-showing');
    const showtimesData = [];

    const showtimeTemplates = [
      { time: '14:00', price: 11.50 },
      { time: '17:30', price: 12.50 },
      { time: '20:45', price: 14.00 },
    ];

    nowShowing.forEach((film, idx) => {
      showtimeTemplates.forEach(tpl => {
        showtimesData.push({
          filmId:         film._id,
          date:           '2026-04-16',
          time:           tpl.time,
          room:           `Salle ${idx + 1}`,
          price:          tpl.price,
          availableSeats: Math.floor(Math.random() * 40) + 10,
        });
      });
    });

    const showtimes = await Showtime.insertMany(showtimesData);
    console.log(`🎟️   ${showtimes.length} séances insérées`);

    console.log('\n✅  Base de données peuplée avec succès !');
    process.exit(0);
  } catch (err) {
    console.error('❌  Erreur :', err.message);
    process.exit(1);
  }
}

seed();
