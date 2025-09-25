'use client'
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Wind, Sun, Droplets, Zap, 
  Snowflake, ArrowRight, ArrowDown, ChevronRight,
  Settings, Filter, Cpu, Lightbulb, Target
} from "lucide-react";
import { useTranslation } from '@/hooks/useTranslation'

export default function Technology() {
  const { t } = useTranslation();

  // Components array for the system components section
  const components = [
    {
      title: t('technology.components.solar.title'),
      desc: t('technology.components.solar.desc'),
      icon: Sun,
      color: "from-yellow-400 to-orange-500",
      specs: [t('technology.components.solar.spec1'), t('technology.components.solar.spec2'), t('technology.components.solar.spec3')]
    },
    {
      title: t('technology.components.fan.title'),
      desc: t('technology.components.fan.desc'),
      icon: Settings,
      color: "from-blue-500 to-cyan-600",
      specs: [t('technology.components.fan.spec1'), t('technology.components.fan.spec2'), t('technology.components.fan.spec3')]
    },
    {
      title: t('technology.components.honeycomb.title'),
      desc: t('technology.components.honeycomb.desc'),
      icon: Filter,
      color: "from-green-500 to-emerald-600",
      specs: [t('technology.components.honeycomb.spec1'), t('technology.components.honeycomb.spec2'), t('technology.components.honeycomb.spec3')]
    },
    {
      title: t('technology.components.control.title'),
      desc: t('technology.components.control.desc'),
      icon: Cpu,
      color: "from-purple-500 to-indigo-600",
      specs: [t('technology.components.control.spec1'), t('technology.components.control.spec2'), t('technology.components.control.spec3')]
    }
  ];

  // Process steps array for the process flow section
  const processSteps = [
    {
      step: "01",
      title: t('technology.process.steps.0.title'),
      desc: t('technology.process.steps.0.desc'),
      icon: Sun,
      color: "from-yellow-400 to-orange-500"
    },
    {
      step: "02",
      title: t('technology.process.steps.1.title'),
      desc: t('technology.process.steps.1.desc'),
      icon: Droplets,
      color: "from-blue-400 to-cyan-500"
    },
    {
      step: "03",
      title: t('technology.process.steps.2.title'),
      desc: t('technology.process.steps.2.desc'),
      icon: Wind,
      color: "from-green-400 to-emerald-500"
    }
  ];

  // Specs arrays for the technical specifications section
  const performanceSpecs = [
    { label: t('technology.specs.performance.0.label'), value: "8-15°C", desc: t('technology.specs.performance.0.desc') },
    { label: t('technology.specs.performance.1.label'), value: "350 m³/h", desc: t('technology.specs.performance.1.desc') },
    { label: t('technology.specs.performance.2.label'), value: "≤20W", desc: t('technology.specs.performance.2.desc') },
    { label: t('technology.specs.performance.3.label'), value: "85%", desc: t('technology.specs.performance.3.desc') },
    { label: t('technology.specs.performance.4.label'), value: "<25dB", desc: t('technology.specs.performance.4.desc') }
  ];
  const physicalSpecs = [
    { label: t('technology.specs.physical.0.label'), value: "60x40x15cm", desc: t('technology.specs.physical.0.desc') },
    { label: t('technology.specs.physical.1.label'), value: "8.5 kg", desc: t('technology.specs.physical.1.desc') },
    { label: t('technology.specs.physical.2.label'), value: "0.3-1.0 L/h", desc: t('technology.specs.physical.2.desc') },
    { label: t('technology.specs.physical.3.label'), value: "5 litros", desc: t('technology.specs.physical.3.desc') },
    { label: t('technology.specs.physical.4.label'), value: "15+ años", desc: t('technology.specs.physical.4.desc') }
  ];

  // Climate array for the climate optimization section
  const climates = [
    {
      type: t('technology.climate.types.hot'),
      humidity: t('technology.climate.humidity.high'),
      performance: t('technology.climate.performance.hot'),
      cooling: t('technology.climate.cooling.hot'),
      efficiency: t('technology.climate.efficiency.hot'),
      icon: Sun,
      color: "from-yellow-400 to-orange-500",
      bgColor: "from-yellow-50 to-orange-100",
      regions: [t('technology.climate.regions.south'), t('technology.climate.regions.coast')]
    },
    {
      type: t('technology.climate.types.temperate'),
      humidity: t('technology.climate.humidity.medium'),
      performance: t('technology.climate.performance.temperate'),
      cooling: t('technology.climate.cooling.temperate'),
      efficiency: t('technology.climate.efficiency.temperate'),
      icon: Wind,
      color: "from-green-400 to-emerald-500",
      bgColor: "from-green-50 to-emerald-100",
      regions: [t('technology.climate.regions.center'), t('technology.climate.regions.north')]
    },
    {
      type: t('technology.climate.types.dry'),
      humidity: t('technology.climate.humidity.low'),
      performance: t('technology.climate.performance.dry'),
      cooling: t('technology.climate.cooling.dry'),
      efficiency: t('technology.climate.efficiency.dry'),
      icon: Droplets,
      color: "from-blue-400 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-100",
      regions: [t('technology.climate.regions.northwest'), t('technology.climate.regions.altiplano')]
    }
  ];
'use client'
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Wind, Sun, Droplets, Zap, 
  Snowflake, ArrowRight, ArrowDown, ChevronRight,
  Settings, Filter, Cpu, Lightbulb, Target
} from "lucide-react";
import { useTranslation } from '@/hooks/useTranslation'

export default function Technology() {
  const { t } = useTranslation();

  // Components array for the system components section
  const components = [
    {
      title: t('technology.components.solar.title'),
      desc: t('technology.components.solar.desc'),
      icon: Sun,
      color: "from-yellow-400 to-orange-500",
      specs: [t('technology.components.solar.spec1'), t('technology.components.solar.spec2'), t('technology.components.solar.spec3')]
    },
    {
      title: t('technology.components.fan.title'),
      desc: t('technology.components.fan.desc'),
      icon: Settings,
      color: "from-blue-500 to-cyan-600",
      specs: [t('technology.components.fan.spec1'), t('technology.components.fan.spec2'), t('technology.components.fan.spec3')]
    },
    {
      title: t('technology.components.honeycomb.title'),
      desc: t('technology.components.honeycomb.desc'),
      icon: Filter,
      color: "from-green-500 to-emerald-600",
      specs: [t('technology.components.honeycomb.spec1'), t('technology.components.honeycomb.spec2'), t('technology.components.honeycomb.spec3')]
    },
    {
      title: t('technology.components.control.title'),
      desc: t('technology.components.control.desc'),
      icon: Cpu,
      color: "from-purple-500 to-indigo-600",
      specs: [t('technology.components.control.spec1'), t('technology.components.control.spec2'), t('technology.components.control.spec3')]
    }
  ];

  // Process steps array for the process flow section
            </div>
      performance: t('technology.climate.performance.dry'),
      cooling: t('technology.climate.cooling.dry'),
      efficiency: t('technology.climate.efficiency.dry'),
      icon: Droplets,
      color: "from-blue-400 to-cyan-500",
      bgColor: "from-blue-50 to-cyan-100",
      regions: [t('technology.climate.regions.northwest'), t('technology.climate.regions.altiplano')]
    }
  ];

"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Wind, Sun, Droplets, Zap, 
  Snowflake, ArrowRight, ArrowDown, ChevronRight,
  Settings, Filter, Cpu, Lightbulb, Target
} from "lucide-react";
import { useTranslation } from '@/hooks/useTranslation';

export default function Technology() {
  const { t } = useTranslation()

  // Components array for the system components section
  const components = [
    {
      title: t('technology.components.solar.title'),
      desc: t('technology.components.solar.desc'),
      icon: Sun,
      color: "from-yellow-400 to-orange-500",
      specs: [t('technology.components.solar.spec1'), t('technology.components.solar.spec2'), t('technology.components.solar.spec3')]
    },
    {
      title: t('technology.components.fan.title'),
      desc: t('technology.components.fan.desc'),
      icon: Settings,
      color: "from-blue-500 to-cyan-600",
      specs: [t('technology.components.fan.spec1'), t('technology.components.fan.spec2'), t('technology.components.fan.spec3')]
    },
    {
      title: t('technology.components.honeycomb.title'),
      desc: t('technology.components.honeycomb.desc'),
      icon: Filter,
      color: "from-green-500 to-emerald-600",
      specs: [t('technology.components.honeycomb.spec1'), t('technology.components.honeycomb.spec2'), t('technology.components.honeycomb.spec3')]
    },
    {
      title: t('technology.components.control.title'),
      desc: t('technology.components.control.desc'),
      icon: Cpu,
      color: "from-purple-500 to-indigo-600",
      specs: [t('technology.components.control.spec1'), t('technology.components.control.spec2'), t('technology.components.control.spec3')]
    }
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-4 -right-4 w-96 h-96 bg-gradient-to-br from-blue-200 to-transparent rounded-full opacity-30 animate-pulse"></div>
          <div className="absolute top-1/3 -left-20 w-80 h-80 bg-gradient-to-br from-green-200 to-transparent rounded-full opacity-25 animate-pulse" style={{ animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 right-1/4 w-64 h-64 bg-gradient-to-br from-cyan-200 to-transparent rounded-full opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <span className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-100 to-green-100 text-blue-800 text-sm font-semibold mb-6 shadow-lg">
              <Cpu className="w-5 h-5 mr-2" />
              {t('technology.hero.badge')}
            </span>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-8">
              {t('technology.hero.title')} <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">CoolMesh</span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
              {t('technology.hero.subtitle')}
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {[
                { value: "85%", label: t('technology.stats.efficiency'), icon: Target, color: "text-green-600" },
                { value: "-15°C", label: t('technology.stats.cooling'), icon: Snowflake, color: "text-blue-600" },
                { value: "20W", label: t('technology.stats.power'), icon: Zap, color: "text-yellow-600" },
                { value: "350m³/h", label: t('technology.stats.airflow'), icon: Wind, color: "text-cyan-600" }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <stat.icon className={`w-8 h-8 ${stat.color} mx-auto mb-3`} />
                  <div className={`text-3xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technical Architecture Section */}
      <section className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {t('technology.architecture.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('technology.architecture.subtitle')}
            </p>
          </motion.div>

                {/* Interactive Hotspots */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1, duration: 0.6 }}
                  className="absolute top-8 right-8 bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-4 rounded-xl shadow-xl cursor-pointer hover:scale-105 transition-transform"
                >
                  <div className="flex items-center space-x-2">
                    <Sun className="w-5 h-5" />
                    <div>
                      <div className="text-sm font-bold">Panel Solar</div>
                      <div className="text-xs opacity-90">Monocristalino 20W</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.5, duration: 0.6 }}
                  className="absolute bottom-8 left-8 bg-gradient-to-br from-blue-500 to-cyan-600 text-white p-4 rounded-xl shadow-xl cursor-pointer hover:scale-105 transition-transform"
                >
                  <div className="flex items-center space-x-2">
                    <Droplets className="w-5 h-5" />
                    <div>
                      <div className="text-sm font-bold">Sistema Hídrico</div>
                      <div className="text-xs opacity-90">Microgoteo controlado</div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 2, duration: 0.6 }}
                  className="absolute top-1/2 right-4 bg-gradient-to-br from-green-500 to-emerald-600 text-white p-4 rounded-xl shadow-xl cursor-pointer hover:scale-105 transition-transform"
                >
                  <div className="flex items-center space-x-2">
                    <Wind className="w-5 h-5" />
                    <div>
                      <div className="text-sm font-bold">Ventilador EC</div>
                      <div className="text-xs opacity-90">Ultra-silencioso</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* System Components */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  {t('technology.components.title')}
                </h3>
              </div>

              {components.map((component, index) => (
                <motion.div
                  key={component.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${component.color} text-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <component.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{component.title}</h4>
                      <p className="text-gray-600 mb-3 leading-relaxed">{component.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {component.specs.map((spec, i) => (
                          <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process Flow Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 text-white relative overflow-hidden">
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
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              {t('technology.process.title')}
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              {t('technology.process.subtitle')}
            </p>
          </motion.div>

          <div>
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/20 transition-all duration-300"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} text-white font-bold flex items-center justify-center text-xl mb-6 shadow-xl mx-auto`}>
                  {step.step}
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-blue-100 leading-relaxed mb-6">{step.desc}</p>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} mx-auto flex items-center justify-center`}>
                    <step.icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                {/* Connecting Arrow */}
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-white/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Mobile Arrows */}
          <div className="md:hidden flex justify-center mt-6 space-x-4">
            <ArrowDown className="w-6 h-6 text-white/50" />
            <ArrowDown className="w-6 h-6 text-white/50" />
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {t('technology.specs.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('technology.climate.subtitle')}
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              {climates.map((climate, idx) => (
                <motion.div
                  key={climate.type}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className={`bg-gradient-to-br ${climate.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  <div className="flex items-center mb-6">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${climate.color} text-white flex items-center justify-center mr-4 shadow-lg`}>
                      <climate.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{climate.type}</h3>
                      <p className="text-gray-600">{climate.humidity}</p>
                    </div>
                  </div>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-700">{t('technology.climate.performance_label')}</span>
                      <span className="font-semibold text-gray-900">{climate.performance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">{t('technology.climate.cooling_label')}</span>
                      <span className="font-semibold text-blue-600">{climate.cooling}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">{t('technology.climate.efficiency_label')}</span>
                      <span className="font-semibold text-green-600">{climate.efficiency}</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">{t('technology.climate.regions_label')}</h4>
                    <div className="flex flex-wrap gap-2">
                      {climate.regions.map((region) => (
                        <span key={region} className="px-3 py-1 bg-white/70 text-gray-700 text-sm rounded-lg font-medium">
                          {region}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              {t('technology.climate.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('technology.components.title')}
            </h3>
            <div>
              {[
                {
                  title: t('technology.components.solar.title'),
                  desc: t('technology.components.solar.desc'),
                  icon: Sun,
                  color: "from-yellow-400 to-orange-500",
                  specs: [t('technology.components.solar.spec1'), t('technology.components.solar.spec2'), t('technology.components.solar.spec3')]
                },
                {
                  title: t('technology.components.fan.title'),
                  desc: t('technology.components.fan.desc'),
                  icon: Settings,
                  color: "from-blue-500 to-cyan-600",
                  specs: [t('technology.components.fan.spec1'), t('technology.components.fan.spec2'), t('technology.components.fan.spec3')]
                },
                {
                  title: t('technology.components.honeycomb.title'),
                  desc: t('technology.components.honeycomb.desc'),
                  icon: Filter,
                  color: "from-green-500 to-emerald-600",
                  specs: [t('technology.components.honeycomb.spec1'), t('technology.components.honeycomb.spec2'), t('technology.components.honeycomb.spec3')]
                },
                {
                  title: t('technology.components.control.title'),
                  desc: t('technology.components.control.desc'),
                  icon: Cpu,
                  color: "from-purple-500 to-indigo-600",
                  specs: [t('technology.components.control.spec1'), t('technology.components.control.spec2'), t('technology.components.control.spec3')]
                }
              ].map((component, index) => (
                <motion.div
                  key={component.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${component.color} text-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      <component.icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-bold text-gray-900 mb-2">{component.title}</h4>
                      <p className="text-gray-600 mb-3 leading-relaxed">{component.desc}</p>
                      <div className="flex flex-wrap gap-2">
                        {component.specs.map((spec, i) => (
                          <span key={i} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg font-medium">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
                viewport={{ once: true }}
                className={`bg-gradient-to-br ${climate.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300`}
              >
                <div className="flex items-center mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${climate.color} text-white flex items-center justify-center mr-4 shadow-lg`}>
                    <climate.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{climate.type}</h3>
                    <p className="text-gray-600">{climate.humidity}</p>
                  </div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Rendimiento:</span>
                    <span className="font-semibold text-gray-900">{climate.performance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Enfriamiento:</span>
                    <span className="font-semibold text-blue-600">{climate.cooling}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Eficiencia:</span>
                    <span className="font-semibold text-green-600">{climate.efficiency}</span>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Tipos de clima:</h4>
                  <div className="flex flex-wrap gap-2">
                    {climate.regions.map((region) => (
                      <span key={region} className="px-3 py-1 bg-white/70 text-gray-700 text-sm rounded-lg font-medium">
                        {region}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              {t('technology.cta.title')}
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              {t('technology.cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/#preorder"
                className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl"
              >
                <span>{t('technology.cta.reserve')}</span>
                <ChevronRight className="w-5 h-5 ml-2" />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center px-8 py-4 bg-white/20 backdrop-blur-sm text-white rounded-xl font-semibold text-lg hover:bg-white/30 transition-colors"
              >
                <span>{t('technology.cta.more_info')}</span>
                <Lightbulb className="w-5 h-5 ml-2" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
