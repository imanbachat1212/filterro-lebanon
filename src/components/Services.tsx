import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Wrench, Settings, RefreshCw, ArrowRight } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const services = [
  {
    icon: Wrench,
    titleKey: 'services.s1.title',
    descKey: 'services.s1.desc',
    gradient: 'from-sky-500 to-sky-700',
    lightBg: 'bg-sky-50',
    border: 'border-sky-100',
    features: [
      { en: 'Free water quality test included', ar: 'فحص جودة المياه مجاناً' },
      { en: 'Professional 2-3 hour install', ar: 'تركيب احترافي 2-3 ساعات' },
      { en: 'System demo & training', ar: 'شرح وتدريب على الجهاز' },
      { en: '2-year full warranty', ar: 'ضمان كامل لسنتين' },
    ],
  },
  {
    icon: Settings,
    titleKey: 'services.s2.title',
    descKey: 'services.s2.desc',
    gradient: 'from-violet-500 to-violet-700',
    lightBg: 'bg-violet-50',
    border: 'border-violet-100',
    features: [
      { en: 'Annual system inspection', ar: 'فحص سنوي للنظام' },
      { en: 'Deep cleaning & sanitization', ar: 'تنظيف وتعقيم عميق' },
      { en: 'Performance & pressure test', ar: 'اختبار الأداء والضغط' },
      { en: 'Priority same-day support', ar: 'دعم ذو أولوية في نفس اليوم' },
    ],
  },
  {
    icon: RefreshCw,
    titleKey: 'services.s3.title',
    descKey: 'services.s3.desc',
    gradient: 'from-emerald-500 to-emerald-700',
    lightBg: 'bg-emerald-50',
    border: 'border-emerald-100',
    features: [
      { en: '100% genuine OEM filters', ar: 'فلاتر أصلية 100%' },
      { en: 'Reminder service included', ar: 'خدمة التذكير مشمولة' },
      { en: 'Quick 30-min replacement', ar: 'استبدال سريع 30 دقيقة' },
      { en: 'All filter brands supported', ar: 'جميع ماركات الفلاتر متاحة' },
    ],
  },
]

export default function Services() {
  const { t, isRTL, lang } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="services" className="py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-bold mb-4 ${isRTL ? 'font-arabic' : ''}`}>
            {t('services.badge')}
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold text-slate-900 ${isRTL ? 'font-arabic' : ''}`}>
            {t('services.title')}
          </h2>
        </motion.div>

        {/* Service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative group rounded-3xl bg-white border ${service.border} shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 overflow-hidden`}
              >
                {/* Gradient top bar */}
                <div className={`h-1.5 bg-gradient-to-r ${service.gradient}`} />

                <div className="p-7">
                  {/* Icon */}
                  <div className={`flex mb-5 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                  </div>

                  {/* Title & description */}
                  <h3 className={`text-xl font-extrabold text-slate-900 mb-3 ${isRTL ? 'font-arabic text-right' : ''}`}>
                    {t(service.titleKey)}
                  </h3>
                  <p className={`text-slate-600 text-sm leading-relaxed mb-5 ${isRTL ? 'font-arabic text-right' : ''}`}>
                    {t(service.descKey)}
                  </p>

                  {/* Features list */}
                  <ul className="space-y-2 mb-7">
                    {service.features.map((feat, j) => (
                      <li key={j} className={`flex items-center gap-2 text-sm text-slate-700 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`flex-shrink-0 w-4 h-4 rounded-full bg-gradient-to-br ${service.gradient} flex items-center justify-center`}>
                          <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className={isRTL ? 'font-arabic' : ''}>{lang === 'ar' ? feat.ar : feat.en}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#contact"
                    className={`flex items-center gap-2 text-sm font-bold text-sky-600 hover:text-sky-700 group/link ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}
                  >
                    {t('services.learn')}
                    <ArrowRight className={`w-4 h-4 transition-transform group-hover/link:translate-x-1 ${isRTL ? 'rotate-180 group-hover/link:-translate-x-1 group-hover/link:translate-x-0' : ''}`} />
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
