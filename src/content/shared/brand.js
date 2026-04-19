export const BRAND = {
  name:         'Colombia Essence',
  tagline:      'MEANINGFUL CONNECTIONS',
  logo:         '/src/assets/logo.webp',
  email:        import.meta.env.VITE_CONTACT_EMAIL || 'administrativo@colombiaessence.com',
  whatsapp:     import.meta.env.VITE_WHATSAPP_DISPLAY || '+57 310 557 8887',
  location:     'Colombia',
  storeUrl:     import.meta.env.VITE_STORE_URL || '#',
  corporateUrl: '/',
  social: {
    whatsapp:  `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '573105578887'}`,
    instagram: import.meta.env.VITE_INSTAGRAM_URL || 'https://www.instagram.com/colombiaessence?igsh=N2pyYzB5YXB4enpi&utm_source=qr',
    facebook:  import.meta.env.VITE_FACEBOOK_URL  || 'https://www.facebook.com/share/1CRcmvr2Xf/?mibextid=wwXIfr',
    linkedin:  import.meta.env.VITE_LINKEDIN_URL  || 'https://www.linkedin.com/company/colombia-essence/?viewAsMember=true',
    tiktok:    import.meta.env.VITE_TIKTOK_URL    || 'https://tiktok.com/@colombiaessence',
  },
};