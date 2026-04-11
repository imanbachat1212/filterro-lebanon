import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const testimonials = [
  {
    nameEn: 'Nadia K.',
    nameAr: 'نادية ك.',
    locationEn: 'Beirut',
    locationAr: 'بيروت',
    rating: 5,
    quoteEn: "Our tap water tasted terrible and we were spending over $80/month on bottled water. Now we have unlimited clean water and saved hundreds of dollars! The installation was quick and the technician was very professional.",
    quoteAr: "كان طعم مياه الصنبور سيئاً وكنا ننفق أكثر من 80 دولاراً شهرياً على مياه الزجاجات. الآن لدينا مياه نقية غير محدودة ووفرنا مئات الدولارات! كان التركيب سريعاً والفني محترفاً جداً.",
    initial: 'N',
    color: 'bg-sky-500',
  },
  {
    nameEn: 'Georges M.',
    nameAr: 'جورج م.',
    locationEn: 'Jounieh',
    locationAr: 'جونية',
    rating: 5,
    quoteEn: "Best investment we ever made for our family. My kids love the taste of the water now. The system has been running perfectly for 2 years with zero issues. Highly recommend Sateh and his team!",
    quoteAr: "أفضل استثمار قمنا به لعائلتنا. أطفالي يحبون طعم الماء الآن. النظام يعمل بشكل مثالي منذ سنتين دون أي مشاكل. أنصح بشدة بسطح وفريقه!",
    initial: 'G',
    color: 'bg-emerald-500',
  },
  {
    nameEn: 'Rania H.',
    nameAr: 'رانيا ح.',
    locationEn: 'Tripoli',
    locationAr: 'طرابلس',
    rating: 5,
    quoteEn: "I was worried about the water quality for my newborn baby. Sateh came, tested our water, showed me how contaminated it was, and installed the system the same day. Now I feel 100% safe giving my baby pure water.",
    quoteAr: "كنت قلقة على جودة المياه لمولودي الجديد. جاء سطح وفحص مياهنا وأراني مدى تلوثها وركّب النظام في نفس اليوم. الآن أشعر بأمان 100% وأنا أعطي طفلي مياهاً نقية.",
    initial: 'R',
    color: 'bg-violet-500',
  },
  {
    nameEn: 'Karim A.',
    nameAr: 'كريم أ.',
    locationEn: 'Sidon',
    locationAr: 'صيدا',
    rating: 5,
    quoteEn: "Called on a Thursday afternoon, they came Friday morning and by noon I had pure water running. The team was clean, professional, and explained everything clearly. Great service at a fair price.",
    quoteAr: "اتصلت ظهر الخميس وجاؤوا صباح الجمعة وبحلول الظهر كانت لدي مياه نقية. الفريق كان نظيفاً ومحترفاً وشرح كل شيء بوضوح. خدمة ممتازة بسعر عادل.",
    initial: 'K',
    color: 'bg-amber-500',
  },
  {
    nameEn: 'Mireille T.',
    nameAr: 'ميريل ت.',
    locationEn: 'Zahle',
    locationAr: 'زحلة',
    rating: 5,
    quoteEn: "We serve customers at our restaurant and water quality is critical. After installing the RO system, the taste of our coffee and food improved dramatically. Our customers even commented on it!",
    quoteAr: "نخدم زبائن في مطعمنا وجودة المياه أمر بالغ الأهمية. بعد تركيب نظام RO، تحسّن طعم قهوتنا وطعامنا بشكل ملحوظ. بل علّق زبائننا على ذلك!",
    initial: 'M',
    color: 'bg-rose-500',
  },
]

export default function Testimonials() {
  const { t, isRTL, lang } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => (c - 1 + testimonials.length) % testimonials.length)
  const next = () => setCurrent(c => (c + 1) % testimonials.length)

  return (
    <section id="testimonials" dir={isRTL ? 'rtl' : 'ltr'} className="py-20 md:py-28 bg-gradient-to-br from-sky-950 to-sky-900">
      <div ref={ref} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className={`inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/90 text-sm font-bold mb-4 ${isRTL ? 'font-arabic' : ''}`}>
            {t('testimonials.badge')}
          </span>
          <h2 className={`text-4xl md:text-5xl font-extrabold text-white ${isRTL ? 'font-arabic' : ''}`}>
            {t('testimonials.title')}
          </h2>
        </motion.div>

        {/* Main testimonial */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="max-w-3xl mx-auto"
            >
              <div className="glass-card rounded-3xl p-8 md:p-12 text-center">
                {/* Quote icon */}
                <Quote className="w-10 h-10 text-sky-400 mx-auto mb-6 opacity-60" />

                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                  ))}
                </div>

                {/* Quote */}
                <p className={`text-slate-700 text-lg md:text-xl leading-relaxed mb-8 font-medium italic ${isRTL ? 'font-arabic' : ''}`}>
                  "{lang === 'ar' ? testimonials[current].quoteAr : testimonials[current].quoteEn}"
                </p>

                {/* Author */}
                <div className={`flex items-center justify-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-12 h-12 rounded-full ${testimonials[current].color} flex items-center justify-center text-white font-bold text-lg`}>
                    {testimonials[current].initial}
                  </div>
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <div className={`font-bold text-slate-800 ${isRTL ? 'font-arabic' : ''}`}>
                      {lang === 'ar' ? testimonials[current].nameAr : testimonials[current].nameEn}
                    </div>
                    <div className={`text-sm text-slate-500 ${isRTL ? 'font-arabic' : ''}`}>
                      {lang === 'ar' ? testimonials[current].locationAr : testimonials[current].locationEn}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className={`flex justify-center items-center gap-4 mt-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all ${current === i ? 'w-6 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/30 hover:bg-white/50'}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mini cards below */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-10">
          {testimonials.map((t2, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`p-3 rounded-xl text-center transition-all ${current === i ? 'bg-white/20 scale-105' : 'bg-white/5 hover:bg-white/10'}`}
            >
              <div className={`w-8 h-8 rounded-full ${t2.color} flex items-center justify-center text-white font-bold text-sm mx-auto mb-1`}>
                {t2.initial}
              </div>
              <div className={`text-xs text-white/70 ${isRTL ? 'font-arabic' : ''}`}>
                {lang === 'ar' ? t2.nameAr : t2.nameEn}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
