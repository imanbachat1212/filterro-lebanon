import { useState, useEffect } from 'react'
import { Menu, X, Droplets } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

export default function Navbar() {
  const { lang, setLang, t, isRTL } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { key: 'nav.home', href: '#hero' },
    { key: 'nav.services', href: '#services' },
    { key: 'nav.about', href: '#whyus' },
    { key: 'nav.faq', href: '#faq' },
    { key: 'nav.contact', href: '#contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-sky-100/50' : 'bg-transparent'
      }`}
      style={{ direction: isRTL ? 'rtl' : 'ltr' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Droplets className="w-5 h-5 text-white" />
            </div>
            <span className={`font-bold text-xl text-slate-800 ${isRTL ? 'font-arabic' : ''}`}>
              {isRTL ? 'نقاء RO' : 'Naqaa RO'}
            </span>
          </a>

          {/* Desktop nav */}
          <div className={`hidden md:flex items-center gap-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {navLinks.map(link => (
              <a
                key={link.key}
                href={link.href}
                className={`text-sm font-semibold text-slate-600 hover:text-sky-600 transition-colors relative group ${isRTL ? 'font-arabic' : ''}`}
              >
                {t(link.key)}
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-sky-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-center" />
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {/* Language switcher */}
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 hover:border-sky-300 hover:bg-sky-50 transition-all text-sm font-semibold text-slate-700"
              aria-label="Switch language"
            >
              <span className="text-base">{lang === 'en' ? '🇱🇧' : '🇺🇸'}</span>
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            {/* CTA button */}
            <a
              href="#contact"
              className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-sky-500 to-sky-600 text-white text-sm font-bold shadow-md shadow-sky-200 hover:shadow-sky-300 hover:-translate-y-0.5 transition-all ${isRTL ? 'font-arabic flex-row-reverse' : ''}`}
            >
              {t('nav.cta')}
            </a>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 py-4 px-2">
            {navLinks.map(link => (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 text-sm font-semibold text-slate-700 hover:text-sky-600 hover:bg-sky-50 rounded-lg transition-colors ${isRTL ? 'text-right font-arabic' : ''}`}
              >
                {t(link.key)}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className={`block mx-4 mt-3 py-2.5 text-center rounded-full bg-gradient-to-r from-sky-500 to-sky-600 text-white text-sm font-bold ${isRTL ? 'font-arabic' : ''}`}
            >
              {t('nav.cta')}
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
