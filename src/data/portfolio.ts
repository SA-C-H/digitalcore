import { Project } from '@/types';

export const projects: Project[] = [
  {
    id: 'restaurant-baobab',
    title: 'Restaurant Le Baobab',
    description: 'Site avec menu interactif, système de réservations et présentation de l\'établissement',
    image: '/projects/restaurant-baobab.jpg',
    technologies: ['Next.js', 'Tailwind CSS', 'Vercel'],
    client: 'Restaurant Le Baobab - Ouagadougou',
    category: 'Restaurant',
    url: 'https://restaurant-baobab.bf'
  },
  {
    id: 'coop-agricole',
    title: 'Coopérative des Producteurs',
    description: 'Plateforme de traçabilité et vente directe pour produits agricoles locaux',
    image: '/projects/coop-agricole.jpg',
    technologies: ['React', 'Node.js', 'MongoDB'],
    client: 'Coopérative Agricole - Bobo-Dioulasso',
    category: 'Agriculture',
    url: 'https://coop-agricole.bf'
  },
  {
    id: 'clinic-sante',
    title: 'Clinique Santé Plus',
    description: 'Site institutionnel avec prise de rendez-vous en ligne et présentation des services',
    image: '/projects/clinic-sante.jpg',
    technologies: ['Next.js', 'TypeScript', 'Supabase'],
    client: 'Clinique Santé Plus - Ouagadougou',
    category: 'Santé',
    url: 'https://clinique-sante.bf'
  },
  {
    id: 'boutique-mode',
    title: 'Boutique Fashion Africa',
    description: 'E-commerce avec paiement mobile et gestion des stocks pour vêtements locaux',
    image: '/projects/boutique-mode.jpg',
    technologies: ['Next.js', 'Stripe', 'PostgreSQL'],
    client: 'Fashion Africa - Ouagadougou',
    category: 'Commerce',
    url: 'https://fashion-africa.bf'
  },
  {
    id: 'ong-education',
    title: 'ONG Éducation pour Tous',
    description: 'Site institutionnel avec gestion des projets, campagnes et donations',
    image: '/projects/ong-education.jpg',
    technologies: ['React', 'Contentful', 'Vercel'],
    client: 'ONG Éducation pour Tous - Koudougou',
    category: 'ONG',
    url: 'https://education-pour-tous.bf'
  },
  {
    id: 'agence-immobiliere',
    title: 'Agence Immobilière Horizon',
    description: 'Plateforme de recherche et publication d\'annonces immobilières avec filtres avancés',
    image: '/projects/agence-immobiliere.jpg',
    technologies: ['Next.js', 'Prisma', 'MySQL'],
    client: 'Agence Horizon - Ouagadougou',
    category: 'Immobilier',
    url: 'https://horizon-immobilier.bf'
  }
];
