import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Bug, Zap, FlaskConical, Layers } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const contaminants = [
  { icon: Bug, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100', titleKey: 'problem.p1.title', descKey: 'problem.p1.desc' },
  { icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100', titleKey: 'problem.p2.title', descKey: 'problem.p2.desc' },
  { icon: FlaskConical, color: 'text-purple-500', bg: 'bg-purple-50', border: 'border-purple-100', titleKey: 'problem.p3.title', descKey: 'problem.p3.desc' },
  { icon: Layers, color: 'text-slate-500', bg: 'bg-slate-50', border: 'border-slate-100', titleKey: 'problem.p4.title', descKey: 'problem.p4.desc' },
]

export default function ProblemStatement() {
  const { t, isRTL } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { value: t('problem.stat1'), label: t('problem.stat1label') },
    { value: t('problem.stat2'), label: t('problem.stat2label') },
    { value: t('problem.stat3'), label: t('problem.stat3label') },
  ]

  return (
    <section id="problem" dir={isRTL ? 'rtl' : 'ltr'} className="py-20 md:py-28 bg-slate-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full bg-red-100 text-red-700 text-sm font-bold mb-4 ${isRTL ? 'font-arabic' : ''}`}>
            {t('problem.badge')}
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 ${isRTL ? 'font-arabic' : ''}`}>
            {t('problem.title')}
          </h2>
          <p className={`text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed ${isRTL ? 'font-arabic' : ''}`}>
            {t('problem.sub')}
          </p>
        </motion.div>

        {/* Contaminant cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contaminants.map((item, i) => {
            const Icon = item.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`rounded-2xl p-6 border ${item.bg} ${item.border} hover:shadow-lg transition-all hover:-translate-y-1 group`}
              >
                <div className={`w-12 h-12 rounded-xl ${item.bg} border ${item.border} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className={`font-bold text-slate-800 mb-2 ${isRTL ? 'font-arabic' : ''}`}>
                  {t(item.titleKey)}
                </h3>
                <p className={`text-sm text-slate-600 leading-relaxed ${isRTL ? 'font-arabic' : ''}`}>
                  {t(item.descKey)}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gradient-to-r from-red-600 to-rose-600 rounded-3xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-white text-center"
        >
          {stats.map((stat, i) => (
            <div key={i} className={`${i < stats.length - 1 ? 'md:border-r border-white/20' : ''} px-4`}>
              <div className={`text-4xl md:text-5xl font-extrabold mb-2 ${isRTL ? 'font-arabic' : ''}`}>
                {stat.value}
              </div>
              <div className={`text-sm md:text-base text-white/80 ${isRTL ? 'font-arabic' : ''}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
