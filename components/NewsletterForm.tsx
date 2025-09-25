"use client"
import { useState } from 'react'
import { useTranslation } from '@/hooks/useTranslation'

export default function NewsletterForm() {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [ok, setOk] = useState<boolean | null>(null)
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setLoading(true)
    try {
      const res = await fetch('/api/newsletter', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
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
    <form onSubmit={onSubmit} className="space-y-3">
      <div className="flex gap-3">
        <input 
          name="email" 
          type="email" 
          required 
          placeholder={t('forms.newsletter.email')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 flex-1 placeholder-gray-500" 
        />
        <button 
          disabled={loading} 
          className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap"
        >
          {loading ? t('forms.newsletter.submitting') : t('forms.newsletter.submit')}
        </button>
      </div>
      {ok === true && <div className="text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl shadow-sm text-sm">{t('forms.newsletter.success')}</div>}
      {ok === false && <div className="text-red-600 bg-red-50 px-4 py-2 rounded-xl shadow-sm text-sm">{t('forms.newsletter.error')}</div>}
    </form>
  )
}
