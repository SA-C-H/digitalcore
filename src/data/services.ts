import { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'site-vitrine',
    title: 'Site Vitrine',
    description: 'Présentation professionnelle de votre entreprise avec design moderne et responsive',
    price: '150 000 FCFA',
    icon: 'Monitor',
    features: [
      'Design moderne et professionnel',
      'Responsive mobile/tablette/desktop',
      'Optimisation SEO de base',
      'Formulaire de contact',
      'Hébergement 1 an inclus',
      'Formation utilisation'
    ],
    popular: true
  },
  {
    id: 'site-ecommerce',
    title: 'Site E-commerce',
    description: 'Boutique en ligne complète avec paiement mobile et gestion des commandes',
    price: '350 000 FCFA',
    icon: 'ShoppingCart',
    features: [
      'Catalogue produits illimité',
      'Paiement mobile (Orange Money, Wave)',
      'Gestion des stocks',
      'Panier et commandes',
      'Tableau de bord admin',
      'Support technique 3 mois'
    ]
  },
  {
    id: 'application-web',
    title: 'Application Web',
    description: 'Solution sur mesure pour besoins spécifiques (gestion, réservations, etc.)',
    price: 'À partir de 500 000 FCFA',
    icon: 'Code',
    features: [
      'Développement sur mesure',
      'Base de données sécurisée',
      'Interface admin complète',
      'API REST si nécessaire',
      'Tests et validation',
      'Documentation technique'
    ]
  },
  {
    id: 'maintenance',
    title: 'Maintenance & Support',
    description: 'Suivi technique et mises à jour pour garantir la performance de votre site',
    price: '25 000 FCFA/mois',
    icon: 'Wrench',
    features: [
      'Mises à jour sécurité',
      'Sauvegardes régulières',
      'Support technique prioritaire',
      'Modifications mineures',
      'Monitoring performance',
      'Rapports mensuels'
    ]
  },
  {
    id: 'refonte',
    title: 'Refonte Site Existant',
    description: 'Modernisation de votre site actuel avec nouvelles technologies',
    price: 'À partir de 200 000 FCFA',
    icon: 'RefreshCw',
    features: [
      'Analyse site existant',
      'Design moderne responsive',
      'Amélioration performance',
      'SEO optimisé',
      'Migration données',
      'Formation nouvelle version'
    ]
  },
  {
    id: 'formation',
    title: 'Formation Digitale',
    description: 'Formation personnalisée pour gérer votre présence en ligne',
    price: '50 000 FCFA/jour',
    icon: 'GraduationCap',
    features: [
      'Gestion de site web',
      'Réseaux sociaux',
      'Marketing digital',
      'SEO basics',
      'Support documents',
      'Session pratique'
    ]
  }
];
