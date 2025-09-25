"use client"
import { useState } from 'react'
import { useTranslation } from '@/hooks/useTranslation'

export default function PreorderForm() {
  const { t } = useTranslation()
  const [loading, setLoading] = useState(false)
  const [ok, setOk] = useState<boolean | null>(null)
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    setLoading(true)
    try {
      const res = await fetch('/api/preorders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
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
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input 
          name="name" 
          required 
          placeholder={t('forms.preorder.name')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-500" 
        />
        <input 
          name="email" 
          type="email" 
          required 
          placeholder={t('forms.preorder.email')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-500" 
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input 
          name="phone" 
          placeholder={t('forms.preorder.phone')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-500" 
        />
        <input 
          name="city" 
          placeholder={t('forms.preorder.city')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-500" 
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input 
          name="state" 
          placeholder={t('forms.preorder.state')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-500" 
        />
        <input 
          name="country" 
          placeholder={t('forms.preorder.country')}
          defaultValue={t('forms.preorder.country_default')}
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 placeholder-gray-500" 
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input 
          name="quantity" 
          type="number" 
          min={1} 
          defaultValue={1} 
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300" 
        />
        <select 
          name="variant" 
          className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300"
        >
          <option value="solar">{t('forms.preorder.variant_solar')}</option>
          <option value="ac">{t('forms.preorder.variant_ac')}</option>
        </select>
      </div>
      <textarea 
        name="notes" 
        placeholder={t('forms.preorder.notes')}
        className="bg-white/50 backdrop-blur-sm rounded-xl px-4 py-3 shadow-lg shadow-blue-500/10 focus:shadow-blue-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all duration-300 w-full placeholder-gray-500" 
        rows={3} 
      />
      <button 
        disabled={loading} 
        className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? t('forms.preorder.submitting') : t('forms.preorder.submit')}
      </button>
      {ok === true && <div className="text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl shadow-sm">{t('forms.preorder.success')}</div>}
      {ok === false && <div className="text-red-600 bg-red-50 px-4 py-2 rounded-xl shadow-sm">{t('forms.preorder.error')}</div>}
    </form>
  )
}
