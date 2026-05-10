import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "home": "Home",
      "menu": "Menu",
      "reservation": "Reservation",
      "dashboard": "Dashboard",
      "admin": "Admin",
      "order_now": "Order Now",
      "book_table": "Book a Table",
      "hero_title": "Authentic Desi Flavors",
      "hero_subtitle": "Experience the best of Umar Khayam Restaurant",
      "cart": "Cart",
      "contact": "Contact",
      "gallery": "Gallery",
      "blog": "Blog"
    }
  },
  ur: {
    translation: {
      "home": "ہوم",
      "menu": "مینو",
      "reservation": "بکنگ",
      "dashboard": "ڈیش بورڈ",
      "admin": "ایڈمن",
      "order_now": "آرڈر کریں",
      "book_table": "ٹیبل بک کریں",
      "hero_title": "اصلی دیسی ذائقے",
      "hero_subtitle": "عمر خیام ریسٹورنٹ کا بہترین تجربہ",
      "cart": "کارٹ",
      "contact": "رابطہ",
      "gallery": "گیلری",
      "blog": "بلاگ"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
