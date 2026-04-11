import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MapPin, Check } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const areas = [
  { en: 'Beirut & Greater Beirut', ar: 'بيروت والضاحية', icon: '🏙️' },
  { en: 'Tripoli & North Lebanon', ar: 'طرابلس وشمال لبنان', icon: '🏛️' },
  { en: 'Sidon & South Lebanon', ar: 'صيدا وجنوب لبنان', icon: '⚓' },
  { en: 'Jounieh & Keserwan', ar: 'جونية وكسروان', icon: '⛵' },
  { en: 'Zahle & Bekaa Valley', ar: 'زحلة والبقاع', icon: '🌿' },
  { en: 'Batroun & North Coast', ar: 'البترون والساحل الشمالي', icon: '🌊' },
  { en: 'Chouf & Aley', ar: 'الشوف وعاليه', icon: '🌲' },
  { en: 'Nabatieh & Tyre', ar: 'النبطية وصور', icon: '🏺' },
]

export default function ServiceAreas() {
  const { t, isRTL, lang } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="areas" dir={isRTL ? 'rtl' : 'ltr'} className="py-20 md:py-28 bg-slate-50">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className={`inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-bold mb-4 ${isRTL ? 'font-arabic' : ''}`}>
              {t('areas.badge')}
            </span>
            <h2 className={`text-4xl md:text-5xl font-extrabold text-slate-900 mb-5 ${isRTL ? 'font-arabic' : ''}`}>
              {t('areas.title')}
            </h2>
            <p className={`text-lg text-slate-600 mb-8 leading-relaxed ${isRTL ? 'font-arabic' : ''}`}>
              {t('areas.sub')}
            </p>

            {/* Areas grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {areas.map((area, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
                  className={`flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-100 shadow-sm hover:border-sky-200 hover:shadow-md transition-all ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <span className="text-xl">{area.icon}</span>
                  <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span className={`text-sm font-semibold text-slate-700 ${isRTL ? 'font-arabic' : ''}`}>
                      {lang === 'ar' ? area.ar : area.en}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Map illustration */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-sky-600 to-sky-800 rounded-3xl p-8 md:p-10 text-white overflow-hidden min-h-[420px] flex flex-col justify-between">
              {/* Lebanon map silhouette (simplified SVG) */}
              <div className="absolute inset-0 flex items-center justify-center opacity-10">
                <svg viewBox="0 0 200 300" className="w-48 h-64" fill="white">
                  <path d="M60,20 L140,20 L160,60 L170,100 L165,140 L155,170 L140,200 L120,240 L100,280 L80,240 L60,200 L45,170 L35,140 L30,100 L40,60 Z" />
                </svg>
              </div>

              {/* Content overlay */}
              <div className="relative z-10">
                <div className="text-6xl mb-4">🇱🇧</div>
                <h3 className={`text-2xl font-extrabold mb-2 ${isRTL ? 'font-arabic' : ''}`}>
                  {isRTL ? 'نغطي كل لبنان' : 'Full Lebanon Coverage'}
                </h3>
                <p className={`text-white/80 text-sm mb-6 ${isRTL ? 'font-arabic' : ''}`}>
                  {isRTL ? 'من الشمال إلى الجنوب، ومن الساحل إلى البقاع' : 'North to South, Coast to Bekaa'}
                </p>
              </div>

              {/* City markers */}
              <div className="relative z-10 space-y-2">
                {[
                  { city: isRTL ? 'بيروت' : 'Beirut', time: isRTL ? 'خلال يوم' : 'Same day' },
                  { city: isRTL ? 'طرابلس' : 'Tripoli', time: isRTL ? '24 ساعة' : '24 hours' },
                  { city: isRTL ? 'صيدا' : 'Sidon', time: isRTL ? '24 ساعة' : '24 hours' },
                  { city: isRTL ? 'زحلة' : 'Zahle', time: isRTL ? '48 ساعة' : '48 hours' },
                ].map((item, i) => (
                  <div key={i} className={`flex items-center justify-between gap-3 bg-white/10 rounded-xl px-4 py-2.5 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <MapPin className="w-4 h-4 text-sky-300" />
                      <span className={`font-semibold text-sm ${isRTL ? 'font-arabic' : ''}`}>{item.city}</span>
                    </div>
                    <span className={`text-xs text-white/70 bg-white/10 px-2 py-1 rounded-lg ${isRTL ? 'font-arabic' : ''}`}>
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
