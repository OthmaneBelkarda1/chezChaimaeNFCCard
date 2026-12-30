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

  // Couleurs de la carte : bleu nuit et or.
  theme: {
    background: '#23283A',
    soft: '#30364B',
    primary: '#F5AE2E',
    primaryDark: '#E59A17',
    rose: '#D79C5D',
    ink: '#FFF8EB',
    surface: '#2B3146',
    onPrimary: '#23283A',
    muted: '#BDC1CF',
    line: '#444B63',
    gold: '#F5AE2E',
    scheme: 'dark',
  },

  order: {
    title: 'Qu’est-ce qui vous fait envie ?',
    subtitle: 'Touchez vos envies, votre message WhatsApp s’écrit tout seul.',
    // Sucré : bio Instagram. Mini pizzas : vitrine photographiée par le client.
    items: [
      { id: 'cookies', title: 'Cookies' },
      { id: 'donuts', title: 'Donuts' },
      { id: 'gateaux', title: 'Gâteaux' },
      { id: 'pizzas', title: 'Mini pizzas' },
      { id: 'tartes', title: 'Tartes' },
      { id: 'pots', title: 'Desserts' },
      { id: 'sales', title: 'Autres salés' },
    ],
    timingLabel: 'Pour quand ?',
    timings: ['Aujourd’hui', 'Demain', 'Une fête'],
    cta: 'Commander sur WhatsApp',
    greeting: 'Bonjour Chez Chaimae, je voudrais passer une commande.',
  },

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
