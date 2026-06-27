const heroes = {
  daia: {
    name: "DAÏA",
    subtitle: "La Sage Cancéreuse",
    quote: "La douleur détruit les faibles… moi, elle m'a forgée.",
    description: "Tu avances même quand tout devrait t'arrêter. Tu transformes tes blessures en force, et ta présence rassure autant qu'elle terrifie.",
    symbol: "assets/heroes/daia.webp",
    portrait: "assets/portraits/daia.webp",
    stats: { Force: 15, Sagesse: 14, Constitution: 13 }
  },
  berk: {
    name: "BERK",
    subtitle: "Le Chasseur",
    quote: "Je ne chasse pas pour tuer. Je chasse pour protéger.",
    description: "Tu es loyal, solide, instinctif. Quand quelqu'un compte pour toi, tu es capable de traverser la montagne entière.",
    symbol: "assets/heroes/berk.webp",
    portrait: "assets/portraits/berk.webp",
    stats: { Force: 16, Courage: 15, Instinct: 14 }
  },
  neon: {
    name: "NEON",
    subtitle: "Le lanceur de dés",
    quote: "Le hasard n'existe pas. Il attend juste qu'on l'écoute.",
    description: "Tu es attiré par l'étrange, les secrets et les choix impossibles. Tu vois des signes là où les autres ne voient que du silence.",
    symbol: "assets/heroes/neon.webp",
    portrait: "assets/portraits/neon.webp",
    stats: { Chance: 16, Magie: 15, Curiosité: 14 }
  },
  taliss: {
    name: "TALISS",
    subtitle: "La Sirène Déchue",
    quote: "Même sans yeux, je vois la vérité des âmes.",
    description: "Tu portes une grande douleur, mais aussi une profondeur rare. Tu ressens ce que les autres cachent et tu avances avec une grâce inquiétante.",
    symbol: "assets/heroes/taliss.webp",
    portrait: "assets/portraits/taliss.webp",
    stats: { Intuition: 16, Volonté: 15, Charisme: 13 }
  },
  mui: {
    name: "MUI",
    subtitle: "Le Voodoiste",
    quote: "Je souris, même quand le jugement me suit.",
    description: "Tu parais léger, mais ton esprit observe tout. Tu sais survivre, improviser, et protéger les tiens dans l'ombre.",
    symbol: "assets/heroes/mui.webp",
    portrait: "assets/portraits/mui.webp",
    stats: { Dextérité: 15, Ruse: 16, Soutien: 14 }
  },
  renom: {
    name: "RENOM",
    subtitle: "Le Frêle Combattant",
    quote: "Je tombe souvent. C'est pour ça que je sais me relever.",
    description: "Tu n'es pas celui qu'on remarque au début, mais tu caches une détermination monstrueuse. Plus tu frôles la limite, plus tu deviens dangereux.",
    symbol: "assets/heroes/renom.webp",
    portrait: "assets/portraits/renom.webp",
    stats: { Résilience: 17, Vitesse: 14, Audace: 13 }
  },
  leffel: {
    name: "LEFFEL",
    subtitle: "La danseuse du vent",
    quote: "Le vent ne fuit pas. Il choisit son chemin.",
    description: "Tu es rapide, malin et créatif. Tu préfères gagner par le mouvement, l'esquive et l'idée que personne n'avait vue venir.",
    symbol: "assets/heroes/leffel.webp",
    portrait: "assets/portraits/leffel.webp",
    stats: { Agilité: 16, Créativité: 15, Précision: 14 }
  },
  dora: {
    name: "DORA",
    subtitle: "L'Exploratrice",
    quote: "Chaque ruine cache une porte. Chaque porte cache un choix.",
    description: "Tu veux comprendre le monde. Tu avances vers l'inconnu, non par inconscience, mais parce que les secrets t'appellent.",
    symbol: "assets/heroes/dora.webp",
    portrait: "assets/portraits/dora.webp",
    stats: { Exploration: 16, Esprit: 14, Courage: 13 }
  }
};

const questions = [
  {
    text: "Face à un danger, quelle est ta première réaction ?",
    answers: [
      { text: "Je protège les autres sans hésiter.", icon: "🛡", points: { daia: 2, berk: 2, mui: 1 } },
      { text: "J'analyse la situation avant d'agir.", icon: "📖", points: { dora: 2, leffel: 1, mui: 1 } },
      { text: "Je fonce, quitte à prendre les coups.", icon: "⚔", points: { berk: 2, renom: 2 } },
      { text: "Je reste dans l'ombre et j'observe.", icon: "🌑", points: { taliss: 2, mui: 2 } }
    ]
  },
  {
    text: "Quel pouvoir t'attire le plus ?",
    answers: [
      { text: "Une force qui grandit avec la douleur.", icon: "🩸", points: { daia: 3, renom: 1 } },
      { text: "Une chance étrange qui change le destin.", icon: "🎲", points: { neon: 3 } },
      { text: "Une arme massive capable de tout briser.", icon: "🔨", points: { berk: 3 } },
      { text: "Une voix ou un regard qui perce les âmes.", icon: "👁", points: { taliss: 3, mui: 1 } }
    ]
  },
  {
    text: "Dans un groupe, tu es plutôt…",
    answers: [
      { text: "Le pilier qui encaisse.", icon: "🏔", points: { daia: 2, berk: 2 } },
      { text: "Le cerveau qui trouve la faille.", icon: "🧠", points: { dora: 2, leffel: 2 } },
      { text: "Celui qu'on sous-estime.", icon: "🕯", points: { renom: 3, mui: 1 } },
      { text: "L'âme mystérieuse impossible à lire.", icon: "🌊", points: { taliss: 2, neon: 2 } }
    ]
  },
  {
    text: "Quel décor te parle le plus ?",
    answers: [
      { text: "Une forêt ancienne pleine de secrets.", icon: "🌲", points: { dora: 2, leffel: 1 } },
      { text: "Une montagne froide où survivre.", icon: "❄️", points: { berk: 2, daia: 1 } },
      { text: "Un phare englouti par les mers.", icon: "🌊", points: { taliss: 3 } },
      { text: "Une table de jeu avec un cube étrange.", icon: "🎲", points: { neon: 3 } }
    ]
  },
  {
    text: "Ton plus grand défaut serait…",
    answers: [
      { text: "Je garde tout pour moi.", icon: "🔒", points: { taliss: 2, mui: 1 } },
      { text: "Je me sacrifie trop facilement.", icon: "🔥", points: { berk: 2, daia: 2 } },
      { text: "Je prends des risques idiots.", icon: "⚡", points: { neon: 2, renom: 2 } },
      { text: "Je veux toujours comprendre, même quand c'est dangereux.", icon: "📜", points: { dora: 2, leffel: 1 } }
    ]
  },
  {
    text: "Quelle phrase te ressemble le plus ?",
    answers: [
      { text: "Je survivrai, même si le monde refuse.", icon: "✦", points: { daia: 3 } },
      { text: "Je reviendrai encore, même à genoux.", icon: "⛓", points: { renom: 3 } },
      { text: "Je préfère voler une chance que l'attendre.", icon: "🃏", points: { mui: 2, neon: 1 } },
      { text: "Je suivrai le vent jusqu'à la vérité.", icon: "🍃", points: { leffel: 3, dora: 1 } }
    ]
  },
  {
    text: "Quel objet choisirais-tu ?",
    answers: [
      { text: "Un marteau immense marqué par la terre.", icon: "🔨", points: { berk: 3 } },
      { text: "Une dague fragile aux reflets roses.", icon: "🗡", points: { renom: 3 } },
      { text: "Un grimoire ancien aux lettres d'or.", icon: "📕", points: { dora: 2, neon: 1 } },
      { text: "Une poupée du jugement.", icon: "🪆", points: { mui: 3 } }
    ]
  },
  {
    text: "À la fin d'une quête, tu veux surtout…",
    answers: [
      { text: "Sauver quelqu'un.", icon: "🤝", points: { berk: 2, daia: 2, mui: 1 } },
      { text: "Découvrir une vérité cachée.", icon: "🔍", points: { dora: 2, taliss: 1, neon: 1 } },
      { text: "Prouver que je suis plus fort qu'avant.", icon: "⚔", points: { renom: 2, leffel: 1 } },
      { text: "Comprendre pourquoi le destin m'a choisi.", icon: "🌌", points: { neon: 2, taliss: 1 } }
    ]
  }
];

let currentQuestion = 0;
let history = [];
let scores = Object.fromEntries(Object.keys(heroes).map(hero => [hero, 0]));

const startBtn = document.querySelector("#startBtn");
const backBtn = document.querySelector("#backBtn");
const restartBtn = document.querySelector("#restartBtn");
const quizSection = document.querySelector("#quiz");
const resultSection = document.querySelector("#resultat");
const questionText = document.querySelector("#questionText");
const answersEl = document.querySelector("#answers");
const questionCounter = document.querySelector("#questionCounter");
const progressPercent = document.querySelector("#progressPercent");
const progressFill = document.querySelector("#progressFill");
const heroesGallery = document.querySelector("#heroesGallery");
const discoverBtn = document.querySelector("#discoverBtn");
const resultSymbol = document.querySelector("#resultSymbol");
const resultImage = document.querySelector("#resultImage");
const resultDetails = document.querySelector("#resultDetails");
const resultIntroTitle = document.querySelector("#resultIntroTitle");

function renderGallery() {
  heroesGallery.innerHTML = Object.entries(heroes).map(([slug, hero]) => `
    <article class="hero-card">
      <img src="${hero.symbol}" alt="Symbole de ${hero.name}" loading="lazy">
      <div>
        <strong>${hero.name}</strong>
        <span>${hero.subtitle}</span>
      </div>
    </article>
  `).join("");
}

function renderQuestion() {
  const question = questions[currentQuestion];
  const progress = Math.round((currentQuestion / questions.length) * 100);

  questionCounter.textContent = `Question ${currentQuestion + 1} / ${questions.length}`;
  progressPercent.textContent = `${progress}%`;
  progressFill.style.width = `${progress}%`;
  questionText.textContent = question.text;
  backBtn.style.visibility = currentQuestion === 0 ? "hidden" : "visible";

  answersEl.innerHTML = question.answers.map((answer, index) => `
    <button class="answer-btn" data-index="${index}">
      <span class="answer-icon">${answer.icon}</span>
      <span>${answer.text}</span>
    </button>
  `).join("");

  document.querySelectorAll(".answer-btn").forEach(button => {
    button.addEventListener("click", () => chooseAnswer(Number(button.dataset.index)));
  });
}

function chooseAnswer(answerIndex) {
  const answer = questions[currentQuestion].answers[answerIndex];
  history.push(answer);

  for (const [hero, value] of Object.entries(answer.points)) {
    scores[hero] += value;
  }

  currentQuestion += 1;

  if (currentQuestion >= questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function goBack() {
  if (currentQuestion === 0) return;

  const previousAnswer = history.pop();
  for (const [hero, value] of Object.entries(previousAnswer.points)) {
    scores[hero] -= value;
  }

  currentQuestion -= 1;
  renderQuestion();
}

function getWinnerSlug() {
  const entries = Object.entries(scores);
  const highest = Math.max(...entries.map(([, score]) => score));
  const tied = entries.filter(([, score]) => score === highest).map(([slug]) => slug);

  // If tied, prefer the hero who got points most recently.
  for (let i = history.length - 1; i >= 0; i--) {
    const recentHeroes = Object.keys(history[i].points);
    const found = recentHeroes.find(slug => tied.includes(slug));
    if (found) return found;
  }

  return tied[0];
}

function showResult() {
  progressPercent.textContent = "100%";
  progressFill.style.width = "100%";

  const winnerSlug = getWinnerSlug();
  const hero = heroes[winnerSlug];

  resultIntroTitle.textContent = "Un symbole répond à ton âme.";
  resultSymbol.src = hero.symbol;
  resultSymbol.alt = `Symbole de ${hero.name}`;
  resultSymbol.classList.remove("hidden", "is-fading");

  resultImage.src = hero.portrait;
  resultImage.alt = hero.name;
  resultImage.classList.add("hidden");

  document.querySelector("#resultName").textContent = hero.name;
  document.querySelector("#resultSubtitle").textContent = hero.subtitle;
  document.querySelector("#resultQuote").textContent = `“${hero.quote}”`;
  document.querySelector("#resultDescription").textContent = hero.description;

  document.querySelector("#resultStats").innerHTML = Object.entries(hero.stats).map(([label, value]) => `
    <div class="stat">
      <span>${label}</span>
      <strong>${value}</strong>
    </div>
  `).join("");

  resultDetails.classList.add("hidden");
  discoverBtn.classList.remove("hidden");

  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  resultSection.scrollIntoView({ behavior: "smooth" });

  discoverBtn.onclick = () => {
    resultSymbol.classList.add("is-fading");

    window.setTimeout(() => {
      resultSymbol.classList.add("hidden");
      discoverBtn.classList.add("hidden");
      resultIntroTitle.textContent = "Tu es…";
      resultImage.classList.remove("hidden");
      resultDetails.classList.remove("hidden");
    }, 430);
  };
}

function startQuiz() {
  currentQuestion = 0;
  history = [];
  scores = Object.fromEntries(Object.keys(heroes).map(hero => [hero, 0]));

  document.querySelector("#accueil").classList.add("hidden");
  resultSection.classList.add("hidden");
  quizSection.classList.remove("hidden");

  renderQuestion();
  quizSection.scrollIntoView({ behavior: "smooth" });
}

function restartQuiz() {
  document.querySelector("#accueil").classList.remove("hidden");
  resultSection.classList.add("hidden");
  quizSection.classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

startBtn.addEventListener("click", startQuiz);
backBtn.addEventListener("click", goBack);
restartBtn.addEventListener("click", restartQuiz);

renderGallery();
