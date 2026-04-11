import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Check } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const stages = [
  { step: '01', titleKey: 'solution.s1', descKey: 'solution.s1d', color: 'from-amber-400 to-amber-500', icon: '🪨' },
  { step: '02', titleKey: 'solution.s2', descKey: 'solution.s2d', color: 'from-slate-400 to-slate-600', icon: '⚫' },
  { step: '03', titleKey: 'solution.s3', descKey: 'solution.s3d', color: 'from-sky-400 to-sky-600', icon: '💧' },
  { step: '04', titleKey: 'solution.s4', descKey: 'solution.s4d', color: 'from-slate-500 to-slate-700', icon: '🌟' },
  { step: '05', titleKey: 'solution.s5', descKey: 'solution.s5d', color: 'from-emerald-400 to-emerald-600', icon: '⚗️' },
]

const benefits = ['solution.benefit1', 'solution.benefit2', 'solution.benefit3', 'solution.benefit4']

export default function Solution() {
  const { t, isRTL } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="solution" dir={isRTL ? 'rtl' : 'ltr'} className="py-20 md:py-28 bg-white">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-bold mb-4 ${isRTL ? 'font-arabic' : ''}`}>
            {t('solution.badge')}
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 ${isRTL ? 'font-arabic' : ''}`}>
            {t('solution.title')}
          </h2>
          <p className={`text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed ${isRTL ? 'font-arabic' : ''}`}>
            {t('solution.sub')}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 5-stage filtration visual */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            {stages.map((stage, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 hover:bg-sky-50 hover:shadow-md transition-all group border border-slate-100 hover:border-sky-200"
              >
                {/* Step number */}
                <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br ${stage.color} flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:scale-110 transition-transform`}>
                  {stage.step}
                </div>
                {/* Connector */}
                {i < stages.length - 1 && (
                  <div className="hidden sm:block absolute left-6 mt-16 w-0.5 h-4 bg-slate-200" />
                )}
                {/* Icon */}
                <div className="text-2xl">{stage.icon}</div>
                {/* Text */}
                <div className="flex-1">
                  <h3 className={`font-bold text-slate-800 mb-0.5 ${isRTL ? 'font-arabic' : ''}`}>
                    {t(stage.titleKey)}
                  </h3>
                  <p className={`text-sm text-slate-500 ${isRTL ? 'font-arabic' : ''}`}>
                    {t(stage.descKey)}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Right: benefits + visual */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {/* Big stat */}
            <div className="relative bg-gradient-to-br from-sky-600 to-sky-800 rounded-3xl p-8 md:p-10 text-white text-center mb-6 overflow-hidden">
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute rounded-full border-4 border-white"
                    style={{
                      width: `${200 + i * 120}px`,
                      height: `${200 + i * 120}px`,
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                    }}
                  />
                ))}
              </div>
              <div className="relative">
                <div className="text-7xl md:text-8xl font-extrabold mb-2 bg-gradient-to-b from-white to-sky-200 bg-clip-text text-transparent">
                  99.9%
                </div>
                <div className={`text-xl font-semibold text-white/90 ${isRTL ? 'font-arabic' : ''}`}>
                  {t('hero.stat4sub')}
                </div>
              </div>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {benefits.map((key, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100"
                >
                  <div className="flex-shrink-0 w-7 h-7 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className={`text-sm font-semibold text-slate-700 ${isRTL ? 'font-arabic' : ''}`}>
                    {t(key)}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
