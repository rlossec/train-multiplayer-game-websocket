import type { Question } from "../types/question";

// Questions de simulation par catégorie
export const MOCK_QUESTIONS: Question[] = [
  // Géographie
  {
    question: "Quelle est la capitale de la France ?",
    options: ["Paris", "Lyon", "Marseille", "Toulouse"],
    correct_answer: "Paris",
    question_points: 10,
    category: "Géographie",
  },
  {
    question: "Quel est le plus grand océan du monde ?",
    options: ["Atlantique", "Pacifique", "Indien", "Arctique"],
    correct_answer: "Pacifique",
    question_points: 15,
    category: "Géographie",
  },
  {
    question: "Quel est le plus grand pays du monde ?",
    options: ["Chine", "États-Unis", "Russie", "Canada"],
    correct_answer: "Russie",
    question_points: 12,
    category: "Géographie",
  },
  {
    question: "Quelle est la capitale de l'Australie ?",
    options: ["Sydney", "Melbourne", "Canberra", "Perth"],
    correct_answer: "Canberra",
    question_points: 8,
    category: "Géographie",
  },

  // Histoire
  {
    question: "En quelle année a eu lieu la Révolution française ?",
    options: ["1789", "1792", "1804", "1815"],
    correct_answer: "1789",
    question_points: 20,
    category: "Histoire",
  },
  {
    question: "Qui était le premier empereur romain ?",
    options: ["Jules César", "Auguste", "Néron", "Caligula"],
    correct_answer: "Auguste",
    question_points: 15,
    category: "Histoire",
  },
  {
    question: "En quelle année a eu lieu la chute du mur de Berlin ?",
    options: ["1987", "1989", "1991", "1993"],
    correct_answer: "1989",
    question_points: 12,
    category: "Histoire",
  },

  // Sciences
  {
    question: "Quelle est la formule chimique de l'eau ?",
    options: ["H2O", "CO2", "NaCl", "O2"],
    correct_answer: "H2O",
    question_points: 8,
    category: "Sciences",
  },
  {
    question: "Quelle est la vitesse de la lumière ?",
    options: ["300 000 km/s", "150 000 km/s", "450 000 km/s", "600 000 km/s"],
    correct_answer: "300 000 km/s",
    question_points: 18,
    category: "Sciences",
  },
  {
    question: "Quel est le symbole chimique de l'or ?",
    options: ["Au", "Ag", "Fe", "Cu"],
    correct_answer: "Au",
    question_points: 10,
    category: "Sciences",
  },
  {
    question: "Combien de planètes composent notre système solaire ?",
    options: ["7", "8", "9", "10"],
    correct_answer: "8",
    question_points: 12,
    category: "Sciences",
  },

  // Art
  {
    question: "Qui a peint la Joconde ?",
    options: ["Michel-Ange", "Léonard de Vinci", "Raphaël", "Botticelli"],
    correct_answer: "Léonard de Vinci",
    question_points: 12,
    category: "Art",
  },
  {
    question: "Dans quel musée se trouve la Joconde ?",
    options: ["Le Louvre", "Le Prado", "Les Uffizi", "Le MoMA"],
    correct_answer: "Le Louvre",
    question_points: 10,
    category: "Art",
  },
  {
    question: "Qui a sculpté la statue de David ?",
    options: ["Michel-Ange", "Donatello", "Bernini", "Rodin"],
    correct_answer: "Michel-Ange",
    question_points: 15,
    category: "Art",
  },

  // Littérature
  {
    question: "Qui a écrit 'Les Misérables' ?",
    options: [
      "Victor Hugo",
      "Alexandre Dumas",
      "Émile Zola",
      "Gustave Flaubert",
    ],
    correct_answer: "Victor Hugo",
    question_points: 15,
    category: "Littérature",
  },
  {
    question: "Quel est le nom de l'auteur de '1984' ?",
    options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "H.G. Wells"],
    correct_answer: "George Orwell",
    question_points: 12,
    category: "Littérature",
  },

  // Musique
  {
    question: "Qui a composé la 'Symphonie du Nouveau Monde' ?",
    options: ["Mozart", "Beethoven", "Dvořák", "Tchaïkovski"],
    correct_answer: "Dvořák",
    question_points: 14,
    category: "Musique",
  },
  {
    question: "Quel instrument de musique a 88 touches ?",
    options: ["Orgue", "Piano", "Harpe", "Clavecin"],
    correct_answer: "Piano",
    question_points: 8,
    category: "Musique",
  },

  // Sport
  {
    question: "Combien de joueurs composent une équipe de football ?",
    options: ["10", "11", "12", "13"],
    correct_answer: "11",
    question_points: 5,
    category: "Sport",
  },
  {
    question: "Dans quel sport utilise-t-on une raquette ?",
    options: ["Football", "Tennis", "Basketball", "Volleyball"],
    correct_answer: "Tennis",
    question_points: 6,
    category: "Sport",
  },

  // Cinéma
  {
    question: "Qui a réalisé 'Pulp Fiction' ?",
    options: [
      "Martin Scorsese",
      "Quentin Tarantino",
      "Steven Spielberg",
      "Francis Ford Coppola",
    ],
    correct_answer: "Quentin Tarantino",
    question_points: 12,
    category: "Cinéma",
  },
  {
    question: "Quel film a remporté l'Oscar du meilleur film en 1994 ?",
    options: ["Forrest Gump", "Pulp Fiction", "The Lion King", "Speed"],
    correct_answer: "Forrest Gump",
    question_points: 15,
    category: "Cinéma",
  },
];

// Questions par catégorie pour faciliter la sélection
export const QUESTIONS_BY_CATEGORY: Record<string, Question[]> = {
  Géographie: MOCK_QUESTIONS.filter((q) => q.category === "Géographie"),
  Histoire: MOCK_QUESTIONS.filter((q) => q.category === "Histoire"),
  Sciences: MOCK_QUESTIONS.filter((q) => q.category === "Sciences"),
  Art: MOCK_QUESTIONS.filter((q) => q.category === "Art"),
  Littérature: MOCK_QUESTIONS.filter((q) => q.category === "Littérature"),
  Musique: MOCK_QUESTIONS.filter((q) => q.category === "Musique"),
  Sport: MOCK_QUESTIONS.filter((q) => q.category === "Sport"),
  Cinéma: MOCK_QUESTIONS.filter((q) => q.category === "Cinéma"),
};

// Questions par niveau de difficulté (basé sur les points)
export const QUESTIONS_BY_DIFFICULTY = {
  Facile: MOCK_QUESTIONS.filter((q) => q.question_points <= 8),
  Moyen: MOCK_QUESTIONS.filter(
    (q) => q.question_points > 8 && q.question_points <= 12
  ),
  Difficile: MOCK_QUESTIONS.filter(
    (q) => q.question_points > 12 && q.question_points <= 15
  ),
  Expert: MOCK_QUESTIONS.filter((q) => q.question_points > 15),
};
