/**
 * Site Configuration
 * Centralized configuration for environment-specific variables
 */

export const siteConfig = {
  // Site URL (e.g., https://monplaisir-cote-cour.fr for production)
  url: import.meta.env.PUBLIC_SITE_URL || 'https://monplaisir-cote-cour.fr',
  
  // Site name
  name: import.meta.env.PUBLIC_SITE_NAME || 'Monplaisir Côté Cour',
  
  // Admin/contact email
  adminEmail: import.meta.env.PUBLIC_ADMIN_EMAIL || 'contact@monplaisir-cote-cour.fr',
  
  // Restaurant details
  restaurant: {
    name: 'Monplaisir Côté Cour',
    address: '64 Avenue des Frères Lumière, 69008 Lyon, France',
    phone: '+33 4 78 75 00 00',
    email: 'contact@monplaisir-cote-cour.fr',
    coordinates: { lat: 45.7452778, lng: 4.8652778 },
    openingHours: {
      lunch: { start: '12:00', end: '14:00' },
      dinner: { start: '19:00', end: '22:30' },
    },
    ratings: {
      google: '4.6/5',
      theFork: '9.1/10',
      tripAdvisor: '3.9/5',
      tripCom: '4.8/5',
    },
  },

  // Social media links
  social: {
    instagram: 'https://www.instagram.com/monplaisircotecour/',
    facebook: 'https://www.facebook.com/371370759650488',
    theFork: 'https://www.thefork.com/restaurant/monplaisir-cote-cour-r20353',
    tripadvisor: 'https://www.tripadvisor.com/Restaurant_Review-g187265-d2329932',
  },

  /**
   * Get absolute URL for a path
   * @example getUrl('/menu') => 'https://monplaisir-cote-cour.fr/menu'
   */
  getUrl: (path: string = '') => {
    const url = new URL(path, siteConfig.url);
    return url.toString();
  },

  /**
   * Get image URL
   * @example getImageUrl('/og-image.jpg') => 'https://monplaisir-cote-cour.fr/og-image.jpg'
   */
  getImageUrl: (imagePath: string) => {
    return siteConfig.getUrl(imagePath);
  },
};

export default siteConfig;
