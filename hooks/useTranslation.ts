'use client'

import { useState, useEffect } from 'react'
import esTranslations from '../messages/es.json'
import enTranslations from '../messages/en.json'

// Translation hook
export function useTranslation() {
  const [lang, setLang] = useState('es')
  const [translations, setTranslations] = useState(esTranslations)

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'es'
    setLang(savedLang)
    loadTranslations(savedLang)

    const handleLanguageChange = (event: CustomEvent) => {
      const newLang = event.detail.language
      setLang(newLang)
      loadTranslations(newLang)
    }

    window.addEventListener('languageChange', handleLanguageChange as EventListener)
    
    return () => {
      window.removeEventListener('languageChange', handleLanguageChange as EventListener)
    }
  }, [])

  const loadTranslations = (language: string) => {
    try {
      if (language === 'en') {
        setTranslations(enTranslations)
      } else {
        setTranslations(esTranslations)
      }
    } catch (error) {
      console.warn(`Could not load translations for ${language}`, error)
      setTranslations(esTranslations)
    }
  }

  const t = (key: string): string => {
    const keys = key.split('.')
    let value: unknown = translations
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k]
      } else {
        value = undefined
        break
      }
    }
    
    return (typeof value === 'string' ? value : key)
  }

  return { t, lang }
}