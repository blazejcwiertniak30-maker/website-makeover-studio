// Données du site, centralisées. Ne rien inventer : les champs TODO restent neutres à l'affichage.
export const SITE = {
  name: "Atelier Lumen",
  url: "https://site-spark-makeovers.lovable.app",
  // TODO: adresse e-mail qui reçoit les demandes du formulaire (vide = envoi désactivé).
  email: "",
  // TODO: téléphone affiché dans le pied de page (vide = masqué).
  phone: "",
  zone: "France et Suisse",
};

export type Offer = { name: string; price: string; pitch: string; intro?: string; items: string[] };

export const OFFERS: Offer[] = [
  {
    name: "Essentiel",
    price: "249 €",
    pitch: "Pour exister en ligne et inspirer confiance.",
    items: [
      "Maquette 100 % gratuite",
      "Design adapté à votre activité",
      "Présentation de votre entreprise",
      "Galerie photos",
      "Formulaire de contact",
      "Accès et itinéraire",
      "Version mobile soignée",
      "Bases du référencement naturel",
      "Mise en ligne accompagnée",
    ],
  },
  {
    name: "Croissance",
    price: "399 €",
    pitch: "Pour attirer plus de demandes.",
    intro: "Tout Essentiel, et en plus :",
    items: [
      "Pages dédiées à vos prestations",
      "Direction artistique approfondie",
      "Actualités ou réalisations",
      "Formulaires de demande détaillés",
      "Réservation ou rendez-vous",
      "Référencement structuré",
      "Mesure d’audience",
    ],
  },
  {
    name: "Premium",
    price: "699 €",
    pitch: "Pour un projet ambitieux, taillé pour vous.",
    intro: "Tout Croissance, et en plus :",
    items: [
      "Concept créatif exclusif",
      "Parcours par public",
      "Animations avancées",
      "Espace réservé à vos clients",
      "Connexions à vos outils métier",
      "Fonctions propres à votre activité",
      "Accompagnement renforcé",
      "Vérification complète",
    ],
  },
];

export const MAINTENANCE = {
  price: "49 € / mois",
  text: "Mises à jour, sauvegardes, surveillance, petites modifications. Facultatif, arrêt à tout moment.",
};
