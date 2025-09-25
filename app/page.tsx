'use client'

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Wind, Sun, Droplets, Zap, Thermometer, Leaf, Clock, Shield, Snowflake } from "lucide-react";
import PreorderForm from "@/components/PreorderForm";
import NewsletterForm from "@/components/NewsletterForm";
import ContactForm from "@/components/ContactForm";
import { useTranslation } from "@/hooks/useTranslation";

export default function Home() {
  const { t } = useTranslation();
  
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section - Enhanced */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23059669' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <motion.div
              initial="initial"
              animate="animate"
              variants={staggerContainer}
              className="text-center lg:text-left"
            >
              <motion.div
                variants={fadeInUp}
                className="mb-6"
              >
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium mb-4">
                  <Leaf className="w-4 h-4 mr-2" />
                  {t('home.hero.badge')}
                </span>
              </motion.div>

              <motion.h1
                variants={fadeInUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight"
              >
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  CoolMesh
                </span>
                <br />
                <span className="text-3xl sm:text-4xl lg:text-5xl">{t('home.hero.title')}</span>
              </motion.h1>

              <motion.p
                variants={fadeInUp}
                className="text-xl text-gray-600 mb-8 leading-relaxed"
              >
                {t('home.hero.subtitle')}
              </motion.p>

              <motion.div
                variants={fadeInUp}
                className="grid sm:grid-cols-2 gap-4 mb-8 text-left"
              >
                <div className="flex items-center space-x-3 p-4 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg shadow-blue-500/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <Droplets className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{t('home.hero.features.water_consumption.title')}</div>
                    <div className="text-sm text-gray-600">{t('home.hero.features.water_consumption.subtitle')}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg shadow-green-500/10">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{t('home.hero.features.maintenance.title')}</div>
                    <div className="text-sm text-gray-600">{t('home.hero.features.maintenance.subtitle')}</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <a 
                  href="#preorder" 
                  className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>{t('home.hero.cta')}</span>
                  <Wind className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </a>
                <Link 
                  href="/technology" 
                  className="px-8 py-4 bg-white/50 backdrop-blur-sm text-gray-700 rounded-xl font-semibold text-lg shadow-lg shadow-gray-500/10 hover:shadow-gray-500/20 hover:bg-white/70 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <span>{t('home.hero.learn_more')}</span>
                  <Sun className="w-5 h-5" />
                </Link>
              </motion.div>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src="/images/ChatGPT Image 24 sept 2025, 02_25_37 p.m..png" 
                  alt="Familia disfrutando del aire fresco con CoolMesh instalado en la ventana" 
                  fill 
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              
              {/* Floating Stats */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="absolute -right-4 top-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg"
              >
                <div className="flex items-center space-x-2 text-sm">
                  <Thermometer className="w-4 h-4 text-blue-500" />
                  <span className="font-semibold">-8°C</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">Enfriamiento</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute -left-4 bottom-8 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg"
              >
                <div className="flex items-center space-x-2 text-sm">
                  <Zap className="w-4 h-4 text-green-500" />
                  <span className="font-semibold">10W</span>
                </div>
                <div className="text-xs text-gray-500 mt-1">Consumo máx.</div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 bg-white/20 backdrop-blur-sm shadow-lg rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Features Section - Enhanced */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('home.features.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.features.subtitle')}
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            variants={staggerContainer}
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: Zap,
                title: t('home.features.items.energy.title'),
                desc: t('home.features.items.energy.desc'),
                color: 'yellow',
                stats: t('home.features.items.energy.stats')
              },
              {
                icon: Thermometer,
                title: t('home.features.items.climate.title'),
                desc: t('home.features.items.climate.desc'),
                color: 'blue',
                stats: t('home.features.items.climate.stats')
              },
              {
                icon: Clock,
                title: t('home.features.items.maintenance.title'),
                desc: t('home.features.items.maintenance.desc'),
                color: 'green',
                stats: t('home.features.items.maintenance.stats')
              },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                className="group relative bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-2xl bg-${feature.color}-100 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-8 h-8 text-${feature.color}-600`} />
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {feature.desc}
                </p>
                
                <div className={`inline-flex px-3 py-1 rounded-full bg-${feature.color}-50 text-${feature.color}-700 text-sm font-medium`}>
                  {feature.stats}
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Benefits */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">
                {t('home.features.additional_benefits.title')}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { icon: Wind, text: t('home.features.additional_benefits.items.ventilation') },
                  { icon: Droplets, text: t('home.features.additional_benefits.items.no_leaks') },
                  { icon: Sun, text: t('home.features.additional_benefits.items.solar_panel') },
                  { icon: Leaf, text: t('home.features.additional_benefits.items.ecological') }
                ].map((benefit, index) => (
                  <div key={index} className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-3">
                      <benefit.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <p className="text-sm text-gray-600">{benefit.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product in Home Environment */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('home.home_section.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('home.home_section.subtitle')}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Product Image - Family Scene */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative h-96 lg:h-[450px] rounded-2xl overflow-hidden shadow-xl">
                <Image 
                  src="/images/ChatGPT Image 24 sept 2025, 02_25_37 p.m..png" 
                  alt="Familia disfrutando del aire fresco con CoolMesh instalado en la ventana" 
                  fill 
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                
                {/* Comfort indicators */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2 text-sm">
                    <Thermometer className="w-4 h-4 text-green-500" />
                    <span className="font-semibold text-gray-900">{t('home.hero.stats.ideal_environment')}</span>
                  </div>
                </div>
                
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-xl shadow-lg">
                  <div className="flex items-center space-x-2 text-sm">
                    <Wind className="w-4 h-4 text-blue-500" />
                    <span className="font-semibold text-gray-900">{t('home.hero.stats.fresh_air')}</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Benefits Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="mb-6">
                <span className="inline-flex items-center px-4 py-2 rounded-full bg-green-100 text-green-800 text-sm font-medium">
                  <Leaf className="w-4 h-4 mr-2" />
                  Sustentabilidad Garantizada
                </span>
              </div>

              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                Comodidad sin comprometer el medio ambiente
              </h3>
              
              <div className="space-y-6">
                {[
                  {
                    icon: Sun,
                    title: t('home.home_section.benefits.renewable_energy.title'),
                    desc: t('home.home_section.benefits.renewable_energy.desc')
                  },
                  {
                    icon: Droplets,
                    title: t('home.home_section.benefits.water_efficiency.title'),
                    desc: t('home.home_section.benefits.water_efficiency.desc')
                  },
                  {
                    icon: Wind,
                    title: t('home.home_section.benefits.air_circulation.title'),
                    desc: t('home.home_section.benefits.air_circulation.desc')
                  },
                  {
                    icon: Shield,
                    title: t('home.home_section.benefits.safe_installation.title'),
                    desc: t('home.home_section.benefits.safe_installation.desc')
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                      <benefit.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">{benefit.title}</h4>
                      <p className="text-gray-600 leading-relaxed">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl border border-blue-100">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">✓</span>
                  </div>
                  <h4 className="font-semibold text-gray-900">{t('home.home_section.guarantee.title')}</h4>
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {t('home.home_section.guarantee.desc')}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works Section - Significantly Enhanced */}
      <section className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-green-50 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-br from-blue-200 to-transparent rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute top-1/2 -left-10 w-64 h-64 bg-gradient-to-br from-green-200 to-transparent rounded-full opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-10 right-1/4 w-48 h-48 bg-gradient-to-br from-cyan-200 to-transparent rounded-full opacity-15 animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 text-sm font-semibold mb-6 shadow-lg shadow-blue-500/10">
              <Sun className="w-5 h-5 mr-2" />
              {t('home.how_it_works.badge')}
            </span>
            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-8">
              {t('home.how_it_works.title')} <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">{t('home.how_it_works.title_highlight')}</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              {t('home.how_it_works.subtitle')}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
            {/* Enhanced Technical Diagram */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl">
                <Image 
                  src="/images/ChatGPT Image 24 sept 2025, 02_25_40 p.m..png" 
                  alt={t('home.how_it_works.diagram_alt')}
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-2xl"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent rounded-3xl pointer-events-none" />
                
                {/* Enhanced Interactive Process Indicators */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                  className="absolute top-6 right-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white p-4 rounded-xl shadow-xl"
                >
                  <div className="flex items-center space-x-3">
                    <Sun className="w-5 h-5" />
                    <div>
                      <div className="text-sm font-bold">{t('home.how_it_works.indicators.solar_panel.title')}</div>
                      <div className="text-xs opacity-90">{t('home.how_it_works.indicators.solar_panel.subtitle')}</div>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="absolute bottom-6 left-6 bg-gradient-to-br from-green-500 to-green-600 text-white p-4 rounded-xl shadow-xl"
                >
                  <div className="flex items-center space-x-3">
                    <Wind className="w-5 h-5" />
                    <div>
                      <div className="text-sm font-bold">{t('home.how_it_works.indicators.fresh_air.title')}</div>
                      <div className="text-xs opacity-90">{t('home.how_it_works.indicators.fresh_air.subtitle')}</div>
                    </div>
                  </div>
                </motion.div>

                {/* Advanced Airflow Animation */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                  {/* Entrada de aire caliente */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={`hot-${i}`}
                      className="absolute w-3 h-3 bg-red-400 rounded-full opacity-70 shadow-lg"
                      style={{
                        left: `${5 + i * 2}%`,
                        top: `${60 + Math.sin(i) * 10}%`,
                      }}
                      animate={{
                        x: [0, 60, 120, 200],
                        y: [0, -10, -20, -40],
                        opacity: [0.7, 0.9, 0.6, 0],
                        scale: [1, 1.2, 0.8, 0.4]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: i * 0.4,
                        ease: "easeOut"
                      }}
                    />
                  ))}
                  
                  {/* Salida de aire fresco */}
                  {[...Array(8)].map((_, i) => (
                    <motion.div
                      key={`cool-${i}`}
                      className="absolute w-3 h-3 bg-blue-400 rounded-full opacity-70 shadow-lg"
                      style={{
                        right: `${5 + i * 2}%`,
                        top: `${40 - Math.sin(i) * 8}%`,
                      }}
                      animate={{
                        x: [0, -80, -160, -240],
                        y: [0, -15, -30, -50],
                        opacity: [0, 0.8, 0.9, 0.7],
                        scale: [0.4, 0.8, 1.2, 1]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: i * 0.4 + 2,
                        ease: "easeOut"
                      }}
                    />
                  ))}

                  {/* Partículas de vapor */}
                  {[...Array(12)].map((_, i) => (
                    <motion.div
                      key={`vapor-${i}`}
                      className="absolute w-2 h-2 bg-cyan-300 rounded-full opacity-60"
                      style={{
                        left: `${30 + (i * 6)}%`,
                        top: `${50 + Math.sin(i * 0.5) * 20}%`,
                      }}
                      animate={{
                        y: [-20, -40, -60],
                        opacity: [0.6, 0.3, 0],
                        scale: [0.8, 1.2, 0.6],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.3,
                        ease: "easeOut"
                      }}
                    />
                  ))}
                </div>

                {/* Temperature Flow Indicators */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 1 }}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2"
                >
                  <div className="flex items-center space-x-2 bg-red-500/90 text-white px-3 py-2 rounded-lg text-sm font-semibold shadow-lg">
                    <Thermometer className="w-4 h-4" />
                    <span>35°C</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2, duration: 1 }}
                  className="absolute right-4 top-1/3"
                >
                  <div className="flex items-center space-x-2 bg-blue-500/90 text-white px-3 py-2 rounded-lg text-sm font-semibold shadow-lg">
                    <Snowflake className="w-4 h-4" />
                    <span>23°C</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Enhanced Technical Details */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  {t('home.how_it_works.engineering.title')} <span className="text-blue-600">{t('home.how_it_works.engineering.title_highlight')}</span>
                </h3>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  {t('home.how_it_works.engineering.subtitle')}
                </p>
              </div>

              {/* Advanced Process Steps */}
              <div className="space-y-6">
                {[
                  {
                    step: "01",
                    title: t('home.how_it_works.engineering.steps.solar_capture.title'),
                    desc: t('home.how_it_works.engineering.steps.solar_capture.desc'),
                    icon: Sun,
                    color: "from-yellow-400 via-orange-500 to-red-500",
                    stats: t('home.how_it_works.engineering.steps.solar_capture.stats'),
                    bgColor: "from-yellow-50 to-orange-50"
                  },
                  {
                    step: "02", 
                    title: t('home.how_it_works.engineering.steps.hydraulic_system.title'),
                    desc: t('home.how_it_works.engineering.steps.hydraulic_system.desc'),
                    icon: Droplets,
                    color: "from-blue-400 via-cyan-500 to-teal-500", 
                    stats: t('home.how_it_works.engineering.steps.hydraulic_system.stats'),
                    bgColor: "from-blue-50 to-cyan-50"
                  },
                  {
                    step: "03",
                    title: t('home.how_it_works.engineering.steps.thermodynamic_cooling.title'),
                    desc: t('home.how_it_works.engineering.steps.thermodynamic_cooling.desc'),
                    icon: Snowflake,
                    color: "from-green-400 via-emerald-500 to-teal-600",
                    stats: t('home.how_it_works.engineering.steps.thermodynamic_cooling.stats'),
                    bgColor: "from-green-50 to-emerald-50"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.2 }}
                    viewport={{ once: true }}
                    className={`group relative bg-gradient-to-br ${item.bgColor} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50`}
                  >
                    <div className="flex items-start space-x-5">
                      <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} text-white font-bold flex items-center justify-center text-lg shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                        {item.step}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <h4 className="font-bold text-gray-900 text-xl">{item.title}</h4>
                          <item.icon className="w-6 h-6 text-gray-400 group-hover:text-gray-600 transition-colors" />
                        </div>
                        <p className="text-gray-600 mb-4 leading-relaxed">{item.desc}</p>
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm text-gray-700 text-sm font-semibold shadow-md">
                          {item.stats}
                        </div>
                      </div>
                    </div>

                    {/* Enhanced Hover Effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Technical Specifications Grid - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">{t('home.how_it_works.specifications.title')}</h3>
              <p className="text-lg text-gray-600">{t('home.how_it_works.specifications.subtitle')}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: t('home.how_it_works.specifications.items.cooling.title'),
                  value: t('home.how_it_works.specifications.items.cooling.value'),
                  desc: t('home.how_it_works.specifications.items.cooling.desc'),
                  icon: Thermometer,
                  color: "text-red-600",
                  bg: "from-red-50 via-pink-50 to-rose-50",
                  metric: t('home.how_it_works.specifications.items.cooling.metric')
                },
                {
                  title: t('home.how_it_works.specifications.items.solar_power.title'),
                  value: t('home.how_it_works.specifications.items.solar_power.value'),
                  desc: t('home.how_it_works.specifications.items.solar_power.desc'),
                  icon: Zap,
                  color: "text-yellow-600", 
                  bg: "from-yellow-50 via-amber-50 to-orange-50",
                  metric: t('home.how_it_works.specifications.items.solar_power.metric')
                },
                {
                  title: t('home.how_it_works.specifications.items.air_flow.title'),
                  value: t('home.how_it_works.specifications.items.air_flow.value'),
                  desc: t('home.how_it_works.specifications.items.air_flow.desc'),
                  icon: Wind,
                  color: "text-cyan-600",
                  bg: "from-cyan-50 via-sky-50 to-blue-50",
                  metric: t('home.how_it_works.specifications.items.air_flow.metric')
                },
                {
                  title: t('home.how_it_works.specifications.items.water_consumption.title'),
                  value: t('home.how_it_works.specifications.items.water_consumption.value'),
                  desc: t('home.how_it_works.specifications.items.water_consumption.desc'),
                  icon: Droplets,
                  color: "text-blue-600",
                  bg: "from-blue-50 via-indigo-50 to-purple-50",
                  metric: t('home.how_it_works.specifications.items.water_consumption.metric')
                }
              ].map((spec, index) => (
                <motion.div
                  key={spec.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`group relative bg-gradient-to-br ${spec.bg} rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl border border-white/50`}
                >
                  <div className={`w-14 h-14 rounded-2xl bg-white ${spec.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    <spec.icon className="w-7 h-7" />
                  </div>
                  <div className={`text-3xl font-bold ${spec.color} mb-2`}>{spec.value}</div>
                  <div className="font-bold text-gray-800 mb-2">{spec.title}</div>
                  <div className="text-sm text-gray-600 mb-3">{spec.desc}</div>
                  <div className="text-xs text-gray-500 bg-white/70 rounded-lg p-2">
                    {spec.metric}
                  </div>

                  {/* Enhanced animated border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-200 via-green-200 to-cyan-200 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Climate Adaptation - Significantly Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 rounded-3xl p-10 shadow-2xl border border-amber-200/50"
          >
            <div className="flex items-start space-x-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-red-500 flex items-center justify-center flex-shrink-0 shadow-xl">
                <span className="text-white text-2xl">🌡️</span>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-amber-900 mb-4">{t('home.how_it_works.climate_adaptation.title')}</h4>
                <div className="grid sm:grid-cols-2 gap-6 text-sm leading-relaxed">
                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-md">
                    <h5 className="font-bold text-green-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      {t('home.how_it_works.climate_adaptation.dry_climate.title')}
                    </h5>
                    <p className="text-amber-800 mb-2">
                      <strong>{t('home.how_it_works.climate_adaptation.dry_climate.performance')}</strong> {t('home.how_it_works.climate_adaptation.dry_climate.desc')}
                    </p>
                    <p className="text-amber-700 text-xs">
                      {t('home.how_it_works.climate_adaptation.dry_climate.efficiency')}
                    </p>
                  </div>
                  <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-md">
                    <h5 className="font-bold text-blue-800 mb-2 flex items-center">
                      <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                      {t('home.how_it_works.climate_adaptation.humid_climate.title')}
                    </h5>
                    <p className="text-amber-800 mb-2">
                      <strong>{t('home.how_it_works.climate_adaptation.humid_climate.performance')}</strong> {t('home.how_it_works.climate_adaptation.humid_climate.desc')}
                    </p>
                    <p className="text-amber-700 text-xs">
                      {t('home.how_it_works.climate_adaptation.humid_climate.efficiency')}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Preorder Section - Enhanced */}
      <section id="preorder" className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.3'%3E%3Cpath d='M40 0C62.091 0 80 17.909 80 40s-17.909 40-40 40S0 62.091 0 40 17.909 0 40 0zm0 4C20.118 4 4 20.118 4 40s16.118 36 36 36 36-16.118 36-36S59.882 4 40 4z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              {t('home.preorder.title')}
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {t('home.preorder.subtitle')}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Preorder Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-2xl"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Reserva sin compromiso</h3>
                <p className="text-gray-600">Te avisamos antes de cobrar. Sin pagos anticipados.</p>
              </div>
              
              <PreorderForm />

              {/* Trust Indicators */}
              <div className="mt-6 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
                  <div className="flex items-center space-x-2">
                    <Shield className="w-4 h-4 text-green-500" />
                    <span>100% Seguro</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span>Sin compromiso</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Pricing & Benefits */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Pricing Cards */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-semibold text-white mb-4">{t('home.preorder.pricing.title')}</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <div className="font-semibold text-white">{t('home.preorder.pricing.solar_model.name')}</div>
                      <div className="text-blue-100 text-sm">{t('home.preorder.pricing.solar_model.desc')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">{t('home.preorder.pricing.solar_model.price')}</div>
                      <div className="text-blue-100 text-sm">{t('home.preorder.pricing.solar_model.range')}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div>
                      <div className="font-semibold text-white">{t('home.preorder.pricing.pluggable_model.name')}</div>
                      <div className="text-blue-100 text-sm">{t('home.preorder.pricing.pluggable_model.desc')}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">{t('home.preorder.pricing.pluggable_model.price')}</div>
                      <div className="text-blue-100 text-sm">{t('home.preorder.pricing.pluggable_model.range')}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h3 className="text-xl font-semibold text-white mb-4">{t('home.preorder.newsletter.title')}</h3>
                <p className="text-blue-100 mb-4 text-sm">
                  {t('home.preorder.newsletter.desc')}
                </p>
                <NewsletterForm />
              </div>

              {/* Launch Benefits */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <h4 className="font-semibold text-white mb-4">{t('home.preorder.benefits.title')}</h4>
                <ul className="space-y-3">
                  {[
                    t('home.preorder.benefits.items.0'),
                    t('home.preorder.benefits.items.1'),
                    t('home.preorder.benefits.items.2'),
                    t('home.preorder.benefits.items.3')
                  ].map((benefit, index) => (
                    <li key={index} className="flex items-center space-x-3 text-blue-100">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="text-sm">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section - Enhanced */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {t('home.contact.title')}
            </h2>
            <p className="text-xl text-gray-600">
              {t('home.contact.subtitle')}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8"
          >
            <ContactForm />
          </motion.div>

          {/* Quick Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="grid sm:grid-cols-3 gap-8">
              <div className="flex flex-col items-center p-6">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <Wind className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{t('home.contact.support_info.technical.title')}</h4>
                <p className="text-gray-600 text-sm">{t('home.contact.support_info.technical.desc')}</p>
              </div>
              
              <div className="flex flex-col items-center p-6">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{t('home.contact.support_info.response.title')}</h4>
                <p className="text-gray-600 text-sm">{t('home.contact.support_info.response.desc')}</p>
              </div>
              
              <div className="flex flex-col items-center p-6">
                <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{t('home.contact.support_info.location.title')}</h4>
                <p className="text-gray-600 text-sm">{t('home.contact.support_info.location.desc')}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
