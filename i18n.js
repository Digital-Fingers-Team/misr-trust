import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// the translations
const resources = {
  en: {
    translation: {
      "Welcome": "Welcome",
      "Official Portal": "Official Portal",
      "Itineraries": "Itineraries",
      "Registry": "Registry",
      "Safety": "Safety",
      "Search places...": "Search places...",
      "Sign In": "Sign In",
      "Dashboard": "Dashboard"
    }
  },
  ar: {
    translation: {
      "Welcome": "مرحباً",
      "Official Portal": "البوابة الرسمية",
      "Itineraries": "مسارات الرحلة",
      "Registry": "السجل",
      "Safety": "السلامة",
      "Search places...": "ابحث عن الأماكن...",
      "Sign In": "تسجيل الدخول",
      "Dashboard": "لوحة القيادة"
    }
  },
  de: {
    translation: {
      "Welcome": "Willkommen",
      "Official Portal": "Offizielles Portal",
      "Itineraries": "Reiserouten",
      "Registry": "Registrieren",
      "Safety": "Sicherheit",
      "Search places...": "Orte suchen...",
      "Sign In": "Anmelden",
      "Dashboard": "Dashboard"
    }
  },
  ru: {
    translation: {
      "Welcome": "Добро пожаловать",
      "Official Portal": "Официальный портал",
      "Itineraries": "Маршруты",
      "Registry": "Реестр",
      "Safety": "Безопасность",
      "Search places...": "Поиск мест...",
      "Sign In": "Войти",
      "Dashboard": "Панель управления"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", // default language
    fallbackLng: "en",
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
