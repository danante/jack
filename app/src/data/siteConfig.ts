/**
 * Configuration du site (coordonnées de contact, réseaux).
 * ⚠️ Valeurs PLACEHOLDER — à remplacer par les vraies infos de Jack avant le lancement.
 * Aucune connexion à Supabase / Cloudinary à ce stade.
 */
export const siteConfig = {
  name: "Mada Jack's Safari",
  subtitle: 'Madagascar · Depuis 2013',

  // Numéro WhatsApp au format international SANS « + » ni espaces (pour wa.me).
  whatsappNumber: '261000000000', // TODO: vrai numéro WhatsApp Business
  whatsappDisplay: '+261 00 000 0000', // version affichée
  phone: '+261 00 000 0000', // TODO: vrai téléphone

  email: 'jack@madajacks-safari.mg', // TODO: vrai email
  location: 'Toliara · Ouest de Madagascar',
  coords: { lat: -23.354, lon: 43.667 },

  social: {
    // TODO: liens réels
    facebook: '',
    instagram: '',
    googleBusiness: '',
  },
} as const;
