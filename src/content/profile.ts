import { asset } from '@/shared/lib/asset';
import type { Profile } from './types';

export const profile: Profile = {
  firstName: 'Nolan',
  fullName: 'Nolan Pécheul',
  status: 'Apprenti développeur chez Arago',
  greeting: "Salut, moi c'est",
  taglinePrefix: 'Je développe',
  taglineWords: [
    'des applications web',
    'des logiciels complets',
  ],
  lead: "Apprenti développeur chez Arago, je travaille sur une DSP (plateforme d'achat publicitaire) et son interface d'administration, en parallèle de mon BUT Informatique à Vannes.",
  photo: { src: asset('media/nolan.webp'), alt: 'Portrait de Nolan Pécheul' },
  badges: [
    { icon: '🎓', title: 'BUT Informatique', subtitle: 'IUT de Vannes' },
  ],
  email: 'contact@nolanpecheul.fr',
  cvUrl: asset('media/CV-Nolan-Pecheul.pdf'),
  cvPreview: asset('media/CV-Nolan-Pecheul.webp'),
  socials: {
    linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nolan-p%C3%A9cheul-59a252318/' },
    github: { label: 'GitHub', href: 'https://github.com/Baglyy' },
  },
  githubRepositoriesUrl: 'https://github.com/Baglyy?tab=repositories',
};
