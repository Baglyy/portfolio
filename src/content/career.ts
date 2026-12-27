import type { Career } from './types';

export const career: Career = {
  education: [
    {
      period: '2024 – 2027',
      title: 'BUT Informatique',
      place: "IUT de Vannes (56) · Réalisation d'applications : conception, développement, validation",
    },
    {
      period: '2022 – 2024',
      title: "Bac STI2D, spécialité SIN (Systèmes d'Information et Numérique)",
      place: 'Lycée La Providence, Montauban-de-Bretagne (35) · Obtenu en juin 2024',
    },
  ],
  experience: [
    {
      period: 'Septembre 2025 – Juillet 2027',
      title: 'Apprentissage · Arago',
      place: 'Agence de publicité · Télétravail',
      details: ["Développement d'un logiciel DSP", "Développement d'un dashboard administrateur"],
    },
    {
      period: 'Juillet 2025',
      title: 'Employé de rayon · Super U',
      place: 'Broons (22)',
      details: ['Gestion des rayons', 'Mise en rayon', 'Conseil aux clients'],
    },
    {
      period: 'Juillet 2024',
      title: 'Agent de production · Mademoiselle Desserts',
      place: 'Usine de Broons (22)',
      details: ['Découpe et emballage des gâteaux'],
    },
    {
      period: 'Juillet – Août 2023',
      title: 'Collecteur de céréales (CDD) · Laguitton',
      place: "Dépôt d'Éréac (22)",
      details: ["Gestion d'un dépôt", 'Accueil des clients', 'Rénovation du dépôt'],
    },
  ],
  languages: [
    { name: 'Anglais', level: 'B1', percent: 60 },
    { name: 'Espagnol', level: 'A2', percent: 38 },
  ],
  hobbies: [
    { icon: '🤝', text: "Bénévole à la foire d'Éréac, chaque année depuis 2023" },
    { icon: '⚽', text: 'Football en club à Broons, de 2022 à 2024' },
  ],
};
