import { useMemo } from 'react';
import { useLanguage, LANGUAGES } from '../contexts/LanguageContext';
import { NAV_CONTENT_ES, NAV_CONTENT_EN, NAV_CONTENT_AR } from '../../content/navigation/nav.content';
import { HERO_CONTENT_ES, HERO_CONTENT_EN, HERO_CONTENT_AR } from '../../content/hero/hero.content';
import { ABOUT_CONTENT_ES, ABOUT_CONTENT_EN, ABOUT_CONTENT_AR } from '../../content/about/about.content';
import { SERVICES_CONTENT_ES, SERVICES_CONTENT_EN, SERVICES_CONTENT_AR } from '../../content/services/services.content';
import { SUSTAINABILITY_CONTENT_ES, SUSTAINABILITY_CONTENT_EN, SUSTAINABILITY_CONTENT_AR } from '../../content/services/sustainability.content';
import { PRODUCTS_CONTENT_ES, PRODUCTS_CONTENT_EN, PRODUCTS_CONTENT_AR } from '../../content/products/products.content';
import { B2B_CONTENT_ES, B2B_CONTENT_EN, B2B_CONTENT_AR } from '../../content/b2b/b2b.content';
import { CONTACT_CONTENT_ES, CONTACT_CONTENT_EN, CONTACT_CONTENT_AR } from '../../content/contact/contact.content';
import { FOOTER_CONTENT_ES, FOOTER_CONTENT_EN, FOOTER_CONTENT_AR } from '../../content/footer/footer.content';
import { PLATFORM_CONTENT_ES, PLATFORM_CONTENT_EN, PLATFORM_CONTENT_AR } from '../../content/platform/platform.content';

export function useContent() {
  const { language } = useLanguage();

  return useMemo(() => {
    const isES = language === LANGUAGES.ES;
    const isAR = language === LANGUAGES.AR;
    return {
      nav:            isES ? NAV_CONTENT_ES            : isAR ? NAV_CONTENT_AR            : NAV_CONTENT_EN,
      hero:           isES ? HERO_CONTENT_ES           : isAR ? HERO_CONTENT_AR           : HERO_CONTENT_EN,
      about:          isES ? ABOUT_CONTENT_ES          : isAR ? ABOUT_CONTENT_AR          : ABOUT_CONTENT_EN,
      services:       isES ? SERVICES_CONTENT_ES       : isAR ? SERVICES_CONTENT_AR       : SERVICES_CONTENT_EN,
      sustainability: isES ? SUSTAINABILITY_CONTENT_ES : isAR ? SUSTAINABILITY_CONTENT_AR : SUSTAINABILITY_CONTENT_EN,
      products:       isES ? PRODUCTS_CONTENT_ES       : isAR ? PRODUCTS_CONTENT_AR       : PRODUCTS_CONTENT_EN,
      b2b:            isES ? B2B_CONTENT_ES            : isAR ? B2B_CONTENT_AR            : B2B_CONTENT_EN,
      contact:        isES ? CONTACT_CONTENT_ES        : isAR ? CONTACT_CONTENT_AR        : CONTACT_CONTENT_EN,
      footer:         isES ? FOOTER_CONTENT_ES         : isAR ? FOOTER_CONTENT_AR         : FOOTER_CONTENT_EN,
      platform:       isES ? PLATFORM_CONTENT_ES       : isAR ? PLATFORM_CONTENT_AR       : PLATFORM_CONTENT_EN,
      language,
    };
  }, [language]);
}