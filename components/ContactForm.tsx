"use client"
import { useState } from 'react'
import { useTranslation } from '@/hooks/useTranslation'

export default function ContactForm() {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [ok, setOk] = useState<boolean | null>(null)
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setLoading(true)
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
      const j = await res.json()
      setOk(j.ok)
      if (j.ok) form.reset()
    } catch {
      setOk(false)
    } finally {
      setLoading(false)
    }
  }
  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-2xl">
      <div className="grid md:grid-cols-2 gap-4">
        <input 
          name="name" 
          required 
          placeholder={t('forms.contact.name')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-gray-500/10 focus:shadow-gray-500/20 focus:outline-none focus:ring-2 focus:ring-gray-500/20 transition-all duration-300 placeholder-gray-500" 
        />
        <input 
          name="email" 
          type="email" 
          required 
          placeholder={t('forms.contact.email')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-gray-500/10 focus:shadow-gray-500/20 focus:outline-none focus:ring-2 focus:ring-gray-500/20 transition-all duration-300 placeholder-gray-500" 
        />
      </div>
      <input 
        name="subject" 
        required 
        placeholder={t('forms.contact.subject')}
        className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-gray-500/10 focus:shadow-gray-500/20 focus:outline-none focus:ring-2 focus:ring-gray-500/20 transition-all duration-300 w-full placeholder-gray-500" 
      />
      <textarea 
        name="message" 
        required 
        placeholder={t('forms.contact.message')}
        className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-gray-500/10 focus:shadow-gray-500/20 focus:outline-none focus:ring-2 focus:ring-gray-500/20 transition-all duration-300 w-full placeholder-gray-500" 
        rows={4} 
      />
      <button 
        disabled={loading} 
        className="bg-gradient-to-r from-gray-800 to-gray-900 text-white px-6 py-3 rounded-xl shadow-lg shadow-gray-500/25 hover:shadow-gray-500/40 hover:from-gray-900 hover:to-black transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? t('forms.contact.submitting') : t('forms.contact.submit')}
      </button>
      {ok === true && <div className="text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl shadow-sm">{t('forms.contact.success')}</div>}
      {ok === false && <div className="text-red-600 bg-red-50 px-4 py-2 rounded-xl shadow-sm">{t('forms.contact.error')}</div>}
    </form>
  )
}
