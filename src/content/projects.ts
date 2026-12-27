import type { Language, Project, ProjectCategory } from './types';

const JAVA: Language = { name: 'Java', color: '#b07219' };
const TYPESCRIPT: Language = { name: 'TypeScript', color: '#3178c6' };
const VUE: Language = { name: 'Vue', color: '#41b883' };
const CSS: Language = { name: 'CSS', color: '#663399' };
const PYTHON: Language = { name: 'Python', color: '#3572A5' };

export const projectFilters: ReadonlyArray<{ id: ProjectCategory | 'all'; label: string }> = [
  { id: 'all', label: 'Tous' },
  { id: 'java', label: 'Java' },
  { id: 'web', label: 'Web' },
  { id: 'python', label: 'Python' },
];

export const projects: readonly Project[] = [
  {
    slug: 'clipso',
    title: 'Clipso',
    description: "Logiciel de montage vidéo : timeline multipiste, filtres, effets, textes animés, changement de voix et export MP4, MOV, WebM ou GIF. Projet en binôme du BUT.",
    emoji: '🎬',
    category: 'python',
    language: PYTHON,
    tags: ['Python', 'PyQt6', 'MoviePy', 'OpenCV'],
    repoUrl: 'https://github.com/Baglyy/clipso',
    tone: 'terracotta',
    featured: true,
  },
  {
    slug: 'application-secouristes',
    title: "Application Secouristes · JO d'hiver 2030",
    description: "Gestion des secouristes bénévoles des Jeux Olympiques d'hiver 2030. Projet en trinôme mené en SAÉ du BUT.",
    emoji: '⛷️',
    category: 'java',
    language: JAVA,
    tags: ['Java', 'JavaFX', 'MySQL', 'UML'],
    repoUrl: 'https://github.com/Baglyy/Application-Secouristes',
    tone: 'forest',
  },
  {
    slug: 'gastrack',
    title: 'GasTrack',
    description: 'Les prix des carburants et les bornes de recharge en France sur une carte interactive, à partir des données publiques du gouvernement.',
    emoji: '⛽',
    category: 'web',
    language: TYPESCRIPT,
    tags: ['React', 'Leaflet', 'API publique'],
    repoUrl: 'https://github.com/Baglyy/gastrack',
    tone: 'sage',
  },
  {
    slug: 'neotrace',
    title: 'NeoTrace',
    description: 'Une application web pour écrire et exécuter des requêtes Cypher sur une base de données Neo4j.',
    emoji: '🕸️',
    category: 'web',
    language: TYPESCRIPT,
    tags: ['React', 'Neo4j', 'Material UI'],
    repoUrl: 'https://github.com/Baglyy/neotrace',
    tone: 'blush',
  },
  {
    slug: 'mongolingo',
    title: 'Mongolingo',
    description: 'Apprendre MongoDB de façon ludique, sur le principe de Duolingo.',
    emoji: '🍃',
    category: 'web',
    language: TYPESCRIPT,
    tags: ['React', 'MongoDB'],
    repoUrl: 'https://github.com/Baglyy/Mongolingo',
    tone: 'sand',
  },
  {
    slug: 'todo',
    title: 'Todo',
    description: 'Une liste de tâches pour organiser son quotidien.',
    emoji: '📝',
    category: 'web',
    language: VUE,
    tags: ['Vue.js', 'TypeScript'],
    repoUrl: 'https://github.com/Baglyy/Todo',
    tone: 'sage',
  },
  {
    slug: 'meteo',
    title: 'Météo',
    description: "La météo d'une ville en un coup d'œil, sur ordinateur comme sur mobile.",
    emoji: '⛅',
    category: 'web',
    language: CSS,
    tags: ['HTML / CSS', 'Responsive'],
    repoUrl: 'https://github.com/Baglyy/Meteo',
    tone: 'blush',
  },
  {
    slug: 'jeu-de-marienbad',
    title: 'Jeu de Marienbad',
    description: 'Le jeu de stratégie de Marienbad, une variante du jeu de Nim, codé en Java.',
    emoji: '🎲',
    category: 'java',
    language: JAVA,
    tags: ['Java', 'Algorithmique'],
    repoUrl: 'https://github.com/Baglyy/Jeu-de-Marienbad',
    tone: 'terracotta',
  },
];
