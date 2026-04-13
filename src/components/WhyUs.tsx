import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Shield, Award, Zap, RotateCcw, Star } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const features = [
  { icon: Users, titleKey: 'whyus.f1', descKey: 'whyus.f1d', color: 'text-sky-600', bg: 'bg-sky-50' },
  { icon: Shield, titleKey: 'whyus.f2', descKey: 'whyus.f2d', color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { icon: Award, titleKey: 'whyus.f3', descKey: 'whyus.f3d', color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: Zap, titleKey: 'whyus.f4', descKey: 'whyus.f4d', color: 'text-amber-600', bg: 'bg-amber-50' },
  { icon: RotateCcw, titleKey: 'whyus.f5', descKey: 'whyus.f5d', color: 'text-rose-600', bg: 'bg-rose-50' },
  { icon: Star, titleKey: 'whyus.f6', descKey: 'whyus.f6d', color: 'text-teal-600', bg: 'bg-teal-50' },
]

export default function WhyUs() {
  const { t, isRTL } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="whyus" dir={isRTL ? 'rtl' : 'ltr'} className="py-20 md:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-6"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-700 text-sm font-bold mb-4 ${isRTL ? 'font-arabic' : ''}`}>
            {t('whyus.badge')}
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 ${isRTL ? 'font-arabic' : ''}`}>
            {t('whyus.title')}
          </h2>
          <p className={`text-lg text-slate-600 max-w-2xl mx-auto ${isRTL ? 'font-arabic' : ''}`}>
            {t('whyus.sub')}
          </p>
        </motion.div>

        {/* Big trust highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-600 via-sky-700 to-emerald-700 p-8 md:p-12 mb-12 text-white"
        >
          {/* Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
            <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-white" />
            <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-white" />
          </div>

          <div className="relative text-center mb-6">
            <div className="text-2xl font-bold text-white/40 tracking-widest">
              {isRTL ? 'نقاء RO — نقاء الماء، نقاء الحياة' : 'Naqaa RO — Pure Water, Pure Life'}
            </div>
          </div>
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { num: '500+', label: isRTL ? 'عائلة سعيدة' : 'Happy Families' },
              { num: '98%', label: isRTL ? 'معدل الرضا' : 'Satisfaction Rate' },
              { num: '0', label: isRTL ? 'شكاوى جودة في 2024' : 'Quality Complaints in 2024' },
            ].map((item, i) => (
              <div key={i} className={`${i < 2 ? 'md:border-r border-white/20' : ''} px-4`}>
                <div className={`text-5xl md:text-6xl font-extrabold mb-2 ${isRTL ? 'font-arabic' : ''}`}>
                  {item.num}
                </div>
                <div className={`text-white/80 text-sm md:text-base ${isRTL ? 'font-arabic' : ''}`}>
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                className="flex gap-4 p-6 rounded-2xl bg-slate-50 hover:bg-white hover:shadow-lg border border-transparent hover:border-slate-200 transition-all group"
              >
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${feat.bg} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${feat.color}`} />
                </div>
                <div>
                  <h3 className={`font-bold text-slate-900 mb-1 ${isRTL ? 'font-arabic' : ''}`}>
                    {t(feat.titleKey)}
                  </h3>
                  <p className={`text-sm text-slate-600 leading-relaxed ${isRTL ? 'font-arabic' : ''}`}>
                    {t(feat.descKey)}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
