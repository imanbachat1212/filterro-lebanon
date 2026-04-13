import { motion } from 'framer-motion'
import { MessageCircle, FlaskConical, ChevronDown } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const WA_LINK = "https://wa.me/96103589196?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20%D9%81%D9%84%D8%A7%D8%AA%D8%B1%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20RO%20%2F%20Hi%2C%20I%20want%20to%20learn%20more%20about%20RO%20water%20filters"

export default function Hero() {
  const { t, isRTL } = useLang()

  const stats = [
    { value: t('hero.stat1'), label: t('hero.stat1sub') },
    { value: t('hero.stat2'), label: t('hero.stat2sub') },
    { value: t('hero.stat3'), label: t('hero.stat3sub') },
    { value: t('hero.stat4'), label: t('hero.stat4sub') },
  ]

  return (
    <section
      id="hero"
      dir={isRTL ? 'rtl' : 'ltr'}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-950 via-sky-800 to-emerald-800" />

      {/* Animated water circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white/10"
            style={{
              width: `${300 + i * 150}px`,
              height: `${300 + i * 150}px`,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animation: `ripple ${3 + i * 1.5}s ease-out ${i * 0.8}s infinite`,
            }}
          />
        ))}

        {/* Floating blobs */}
        <div className="absolute top-1/4 right-1/4 w-64 h-64 rounded-full bg-sky-400/10 blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-emerald-400/10 blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>

      {/* Water drops decoration */}
      <div className="absolute top-32 right-12 opacity-20 hidden lg:block">
        <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
          <path d="M30 0C30 0 0 40 0 55C0 72 13 80 30 80C47 80 60 72 60 55C60 40 30 0 30 0Z" fill="white"/>
        </svg>
      </div>
      <div className="absolute bottom-40 left-16 opacity-15 hidden lg:block" style={{ animationDelay: '2s' }}>
        <svg width="40" height="54" viewBox="0 0 60 80" fill="none">
          <path d="M30 0C30 0 0 40 0 55C0 72 13 80 30 80C47 80 60 72 60 55C60 40 30 0 30 0Z" fill="white"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col items-center text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-semibold mb-8"
        >
          <span>{t('hero.badge')}</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className={`text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6 ${isRTL ? 'font-arabic' : ''}`}
        >
          <span className="block text-3xl md:text-4xl lg:text-5xl font-bold text-white/60 tracking-widest mb-2">
            {isRTL ? 'نقاء RO' : 'Naqaa RO'}
          </span>
          <span className="block">{t('hero.headline1')}</span>
          <span className="block bg-gradient-to-r from-sky-300 to-emerald-300 bg-clip-text text-transparent">
            {t('hero.headline2')}
          </span>
          <span className="block text-white/90 text-4xl md:text-5xl lg:text-6xl mt-1">
            {t('hero.headline3')}
          </span>
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className={`text-lg md:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed ${isRTL ? 'font-arabic' : ''}`}
        >
          {t('hero.sub')}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`flex flex-col sm:flex-row gap-4 mb-16 ${isRTL ? 'sm:flex-row-reverse' : ''}`}
        >
          <a
            href="#contact"
            className={`flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white text-sky-700 font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}
          >
            <FlaskConical className="w-5 h-5" />
            {t('hero.cta1')}
          </a>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-emerald-500 text-white font-bold text-lg shadow-xl shadow-emerald-900/30 hover:bg-emerald-400 hover:-translate-y-1 transition-all ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}
          >
            <MessageCircle className="w-5 h-5" />
            {t('hero.cta2')}
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full max-w-3xl"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-4 md:p-5 text-center hover:bg-white/20 transition-colors"
            >
              <div className={`text-2xl md:text-3xl font-extrabold text-white mb-1 ${isRTL ? 'font-arabic' : ''}`}>
                {stat.value}
              </div>
              <div className={`text-xs md:text-sm text-white/70 ${isRTL ? 'font-arabic' : ''}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="relative flex justify-center pb-8">
        <a href="#problem" className="flex flex-col items-center gap-1 text-white/50 hover:text-white/80 transition-colors">
          <span className="text-xs">scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
