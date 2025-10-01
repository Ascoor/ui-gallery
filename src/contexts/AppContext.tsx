import React, { createContext, useContext, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

interface AppContextType {
  theme: 'light' | 'dark';
  language: 'en' | 'ar';
  direction: 'ltr' | 'rtl';
  toggleTheme: () => void;
  toggleLanguage: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setLanguage: (lang: 'en' | 'ar') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { i18n } = useTranslation();
  const [theme, setThemeState] = useState<'light' | 'dark'>('light');
  const [language, setLanguageState] = useState<'en' | 'ar'>('en');
  const direction = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    // Load saved preferences
    const savedTheme = localStorage.getItem('dashboard-theme') as 'light' | 'dark' || 'light';
    const savedLanguage = localStorage.getItem('dashboard-language') as 'en' | 'ar' || 'en';
    
    setThemeState(savedTheme);
    setLanguageState(savedLanguage);
    i18n.changeLanguage(savedLanguage);
  }, [i18n]);

  useEffect(() => {
    // Apply theme to document
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    
    // Apply direction to document
    document.documentElement.setAttribute('dir', direction);
    document.documentElement.setAttribute('lang', language);
    
    // Save to localStorage
    localStorage.setItem('dashboard-theme', theme);
    localStorage.setItem('dashboard-language', language);
  }, [theme, language, direction]);

  const toggleTheme = () => {
    setThemeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleLanguage = () => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguageState(newLang);
    i18n.changeLanguage(newLang);
  };

  const setTheme = (newTheme: 'light' | 'dark') => {
    setThemeState(newTheme);
  };

  const setLanguage = (newLang: 'en' | 'ar') => {
    setLanguageState(newLang);
    i18n.changeLanguage(newLang);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        language,
        direction,
        toggleTheme,
        toggleLanguage,
        setTheme,
        setLanguage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}