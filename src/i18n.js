import i18n from "i18next";
import { initReactI18next } from "react-i18next";

// Detect browser language
const savedLanguage = localStorage.getItem("appLanguage");
const browserLanguage = navigator.language.split("-")[0];

const defaultLanguage = savedLanguage || browserLanguage || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        welcome: "Welcome to Health.io",
        subtitle: "Smart Digital Healthcare Platform",
        features: "Our Smart Features"
      }
    },
    hi: {
      translation: {
        welcome: "Health.io में आपका स्वागत है",
        subtitle: "स्मार्ट डिजिटल हेल्थकेयर प्लेटफॉर्म",
        features: "हमारी स्मार्ट सुविधाएं"
      }
    },
    or: {
      translation: {
        welcome: "Health.io କୁ ସ୍ୱାଗତ",
        subtitle: "ସ୍ମାର୍ଟ ଡିଜିଟାଲ୍ ସ୍ୱାସ୍ଥ୍ୟ ପ୍ଲାଟଫର୍ମ",
        features: "ଆମର ସ୍ମାର୍ଟ ବିଶେଷତା"
      }
    }
  },
  lng: defaultLanguage,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false
  }
});

export default i18n;
