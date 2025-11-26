"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'fr' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

const translations = {
  fr: {
    // Navigation
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    education: "Formation",
    contact: "Contact",
    // Hero
    name: "DAISA LUISE MONTEIRO",
    subtitle: "Développeuse web et mobile ",
    contactMe: "Me contacter",
    viewProjects: "Voir mes projets",
    downloadCvFr: "CV Français",
    downloadCvEn: "CV Anglais",
    github: "GitHub",
    linkedin: "LinkedIn",
    whatsapp: "WhatsApp",
    email: "Email",
  },
  en: {
    // Navigation
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    // Hero
    name: "DAISA LUISE MONTEIRO",
    subtitle: "Web & Mobile Developer",
    contactMe: "Contact Me",
    viewProjects: "View My Projects",
    downloadCvFr: "CV French",
    downloadCvEn: "CV English",
    github: "GitHub",
    linkedin: "LinkedIn",
    whatsapp: "WhatsApp",
    email: "Email",
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('fr')

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language || 'fr'
    setLanguageState(saved)
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
  }

  const t = (key: string) => {
    return translations[language][key as keyof typeof translations.fr] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
