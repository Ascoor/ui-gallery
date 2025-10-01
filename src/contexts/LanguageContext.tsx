import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

type Language = 'ar' | 'en';
type Direction = 'rtl' | 'ltr';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Translation dictionary
const translations = {
  ar: {
    // Header
    'nav.gallery.title': 'معرض شرائط التنقل',
    'nav.gallery.subtitle': 'مجموعة احترافية من تصاميم شرائط التنقل والجانبية',
    
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.navbars': 'شرائط علوية',
    'nav.sidebars': 'شرائط جانبية',
    'nav.combined': 'مدمجة',
    'nav.docs': 'التوثيق',
    
    // Actions
    'action.search': 'البحث...',
    'action.filter': 'تصفية',
    'action.preview': 'معاينة',
    'action.download': 'تحميل',
    'action.copy.code': 'نسخ الكود',
    'action.toggle.theme': 'تبديل المظهر',
    'action.toggle.language': 'English',
    
    // Filters
    'filter.all': 'الكل',
    'filter.light': 'فاتح',
    'filter.dark': 'داكن',
    'filter.vibrant': 'زاهي',
    'filter.calm': 'هادئ',
    'filter.pastel': 'باستيل',
    'filter.glass': 'زجاجي',
    
    // Components
    'component.profile': 'الملف الشخصي',
    'component.notifications': 'الإشعارات',
    'component.search': 'البحث',
    'component.language': 'اللغة',
    'component.breadcrumb': 'مسار التنقل',
    'component.tabs': 'التبويبات',
    'component.dropdown': 'القائمة المنسدلة',
    'component.actions': 'إجراءات سريعة',
    'component.calendar': 'تقويم مصغر',
    'component.tasks': 'قائمة المهام',
    'component.chat': 'فقاعة الدردشة',
    'component.toggle': 'مفتاح التبديل',
    
    // Gallery
    'gallery.total.designs': 'تصميمًا',
    'gallery.navbar.count': 'شريط علوي',
    'gallery.sidebar.count': 'شريط جانبي',
    'gallery.combined.count': 'تصميم مدمج',
  },
  en: {
    // Header
    'nav.gallery.title': 'Navigation Gallery',
    'nav.gallery.subtitle': 'Professional collection of navbar and sidebar designs',
    
    // Navigation
    'nav.home': 'Home',
    'nav.navbars': 'Navbars',
    'nav.sidebars': 'Sidebars',
    'nav.combined': 'Combined',
    'nav.docs': 'Documentation',
    
    // Actions
    'action.search': 'Search...',
    'action.filter': 'Filter',
    'action.preview': 'Preview',
    'action.download': 'Download',
    'action.copy.code': 'Copy Code',
    'action.toggle.theme': 'Toggle Theme',
    'action.toggle.language': 'العربية',
    
    // Filters
    'filter.all': 'All',
    'filter.light': 'Light',
    'filter.dark': 'Dark',
    'filter.vibrant': 'Vibrant',
    'filter.calm': 'Calm',
    'filter.pastel': 'Pastel',
    'filter.glass': 'Glass',
    
    // Components
    'component.profile': 'Profile',
    'component.notifications': 'Notifications',
    'component.search': 'Search',
    'component.language': 'Language',
    'component.breadcrumb': 'Breadcrumb',
    'component.tabs': 'Tabs',
    'component.dropdown': 'Dropdown',
    'component.actions': 'Quick Actions',
    'component.calendar': 'Mini Calendar',
    'component.tasks': 'Task List',
    'component.chat': 'Chat Bubble',
    'component.toggle': 'Toggle Switch',
    
    // Gallery
    'gallery.total.designs': 'designs',
    'gallery.navbar.count': 'navbars',
    'gallery.sidebar.count': 'sidebars',
    'gallery.combined.count': 'combined',
  }
};

interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider = ({ children }: LanguageProviderProps) => {
  const [language, setLanguage] = useState<Language>(() => {
    const savedLanguage = localStorage.getItem('nav-gallery-language');
    return (savedLanguage as Language) || 'ar';
  });

  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const root = window.document.documentElement;
    root.setAttribute('dir', direction);
    root.setAttribute('lang', language);
    localStorage.setItem('nav-gallery-language', language);
  }, [language, direction]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ 
      language, 
      direction, 
      setLanguage, 
      toggleLanguage, 
      t 
    }}>
      {children}
    </LanguageContext.Provider>
  );
};