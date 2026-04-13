import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const faqKeys = [
  { q: 'faq.q1', a: 'faq.a1' },
  { q: 'faq.q2', a: 'faq.a2' },
  { q: 'faq.q3', a: 'faq.a3' },
  { q: 'faq.q4', a: 'faq.a4' },
  { q: 'faq.q5', a: 'faq.a5' },
  { q: 'faq.q6', a: 'faq.a6' },
  { q: 'faq.q7', a: 'faq.a7' },
  { q: 'faq.q8', a: 'faq.a8' },
  { q: 'faq.q9', a: 'faq.a9' },
  { q: 'faq.q10', a: 'faq.a10' },
]

export default function FAQ() {
  const { t, isRTL } = useLang()
  const [openIdx, setOpenIdx] = useState<number | null>(0)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div ref={ref} className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full bg-sky-100 text-sky-700 text-sm font-bold mb-4 ${isRTL ? 'font-arabic' : ''}`}>
            {t('faq.badge')}
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold text-slate-900 ${isRTL ? 'font-arabic' : ''}`}>
            {t('faq.title')}
          </h2>
        </motion.div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqKeys.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={`rounded-2xl border transition-all ${openIdx === i ? 'border-sky-200 bg-sky-50/50 shadow-md' : 'border-slate-100 bg-white hover:border-sky-100 hover:bg-slate-50'}`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className={`w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                aria-expanded={openIdx === i}
              >
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <span className={`flex-shrink-0 w-7 h-7 rounded-lg ${openIdx === i ? 'bg-sky-500' : 'bg-slate-100'} flex items-center justify-center text-xs font-bold ${openIdx === i ? 'text-white' : 'text-slate-500'} transition-colors`}>
                    {i + 1}
                  </span>
                  <span dir={isRTL ? 'rtl' : undefined} className={`font-bold text-slate-800 text-sm md:text-base ${isRTL ? 'font-arabic text-right' : ''}`}>
                    {t(item.q)}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-300 ${openIdx === i ? 'rotate-180 text-sky-500' : ''}`}
                />
              </button>

              <AnimatePresence>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className={`px-5 md:px-6 pb-5 md:pb-6 ${isRTL ? 'pl-5 pr-16 text-right' : 'pl-16'}`}>
                      <p dir={isRTL ? 'rtl' : undefined} className={`text-slate-600 leading-relaxed text-sm md:text-base ${isRTL ? 'font-arabic text-right' : ''}`}>
                        {t(item.a)}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
