import type { BusinessConfig } from './types'

/**
 *  CHEZ CHAIMAE, salé et sucré, Témara. All client data for this card lives here.
 *  Sources : carte imprimée (source-photos/), Instagram @chez_chaimae_96, fiche Google Maps.
 */
export const business: BusinessConfig = {
  company: {
    name: 'Chez Chaimae',
    activity: 'Pâtisserie, salé et sucré',
    slogan: 'Cookies, gâteaux, tartes, desserts et mini pizzas à Témara.',
    eyebrow: 'Témara, Maroc',
  },

  // Écrit comme sur la carte imprimée.
  logo: { primary: 'Chez_chaimae', secondary: 'salé et sucré' },

  profile: {
    firstName: 'Chez',
    lastName: 'Chaimae',
    photoJpeg: '/brand/contact.jpg',
  },

  contact: {
    phone: '+212668785532',
    phoneDisplay: '06 68 78 55 32',
    // WhatsApp : même numéro que la carte. À CONFIRMER avec le client.
    whatsapp: '212668785532',
    address: {
      // Carte imprimée ; la rue et le code postal viennent de la fiche Google.
      street: 'Hay Inbiaat, Témara 2, Lot Essalam',
      details: 'Rue Dat Al Rikaa',
      city: 'Témara',
      postalCode: '12000',
      country: 'Maroc',
    },
    // Fiche Google « Chez chaimae » (https://share.google/0kR4VK05DpWLmcF8C).
    geo: { lat: 33.9193556, lng: -6.9095148 },
    mapsCid: '1439195531790726965',
  },

  // Couleurs de la boutique : rose poudré de la vitrine, bordeaux de l’enseigne.
  theme: {
    background: '#E9CFC8',
    soft: '#F6E7E2',
    primary: '#8E1429',
    primaryDark: '#6E0F20',
    rose: '#C7A49A',
    ink: '#3B1118',
    surface: '#FFF9F7',
    onPrimary: '#FFF9F7',
    muted: '#6B4548',
    line: '#DDBDB5',
    gold: '#8E1429',
    scheme: 'light',
  },

  // Photos libres de droits (CC0), à remplacer par celles de la boutique. Voir README.md.
  hero: { main: '/images/gateau.webp', front: '/images/pile.webp', small: '/images/pizzas.webp' },

  products: {
    title: 'Nos douceurs, sucrées et salées',
    subtitle: 'Écrivez-nous pour commander.',
    // Sucré : bio Instagram. Mini pizzas : vitrine photographiée par le client.
    items: [
      { title: 'Cookies', photo: '/images/cookies.webp' },
      { title: 'Donuts', photo: '/images/donuts.webp' },
      { title: 'Gâteaux', photo: '/images/gateaux.webp' },
      { title: 'Mini pizzas', photo: '/images/pizzas.webp' },
      { title: 'Tartes', photo: '/images/tartes.webp' },
      { title: 'Desserts', photo: '/images/desserts.webp' },
      { title: 'Autres salés', photo: '/images/sales.webp' },
    ],
    cta: 'Commander sur WhatsApp',
    message: 'Bonjour Chez Chaimae, je voudrais passer une commande.',
  },

  // Photo envoyée par le client.
  shop: { src: '/images/boutique.webp', alt: 'La vitrine de Chez Chaimae à Témara', width: 570, height: 456 },

  share: {
    // Final production URL. Leave empty to use the URL the page is opened from.
    canonicalUrl: '',
    title: 'Chez Chaimae, salé et sucré',
    text: 'Chez Chaimae, pâtisserie salée et sucrée à Témara.',
  },

  social: [{ label: 'Instagram', url: 'https://www.instagram.com/chez_chaimae_96', icon: 'instagram', handle: '@chez_chaimae_96' }],

  seo: {
    title: 'Chez Chaimae | Salé et sucré, Témara',
    description: 'Chez Chaimae, pâtisserie salée et sucrée à Témara : cookies, donuts, gâteaux, tartes, desserts et mini pizzas. Commande au 06 68 78 55 32.',
  },
}

export default business
