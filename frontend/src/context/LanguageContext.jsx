import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../translations.jsx';

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
    const [lang, setLang] = useState(() => {
        return localStorage.getItem('preferredLanguage') || 'english';
    });

    const setLanguage = (code) => {
        localStorage.setItem('preferredLanguage', code);
        setLang(code);
    };

    // t() — translation lookup with fallback to english
    const t = (key) => {
        const langData = translations[lang] || translations['english'];
        return langData[key] || translations['english'][key] || key;
    };

    return (
        <LanguageContext.Provider value={{ lang, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
    return ctx;
};
