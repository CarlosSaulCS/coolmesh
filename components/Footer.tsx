'use client'
import Link from 'next/link'
import { useTranslation } from '@/hooks/useTranslation'

export default function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo y descripción */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">C</span>
              </div>
              <span className="text-xl font-bold">CoolMesh</span>
            </div>
            <p className="text-gray-300 mb-4">
              {t('footer.description')}
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                Facebook
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                Twitter
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white transition-colors">
                Instagram
              </Link>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.product.title')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#features" className="text-gray-300 hover:text-white transition-colors">
                  {t('footer.product.features')}
                </Link>
              </li>
              <li>
                <Link href="#specs" className="text-gray-300 hover:text-white transition-colors">
                  {t('footer.product.specifications')}
                </Link>
              </li>
              <li>
                <Link href="#preorder" className="text-gray-300 hover:text-white transition-colors">
                  {t('footer.product.preorder')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.contact.title')}</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#contact" className="text-gray-300 hover:text-white transition-colors">
                  {t('footer.contact.contact_us')}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-gray-300 hover:text-white transition-colors">
                  {t('footer.contact.support')}
                </Link>
              </li>
              <li>
                <span className="text-gray-300">{t('footer.contact.location')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Línea divisoria */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              {t('footer.copyright')}
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                {t('footer.links.privacy')}
              </Link>
              <Link href="#" className="text-gray-300 hover:text-white text-sm transition-colors">
                {t('footer.links.terms')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}