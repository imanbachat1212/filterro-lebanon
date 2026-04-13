import { Droplets, Phone, MessageCircle, Clock, MapPin } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const WA_LINK = "https://wa.me/96103589196?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20%D9%81%D9%84%D8%A7%D8%AA%D8%B1%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20RO"

export default function Footer() {
  const { t, isRTL } = useLang()

  return (
    <footer dir={isRTL ? 'rtl' : 'ltr'} className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className={`flex items-center gap-2 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center shadow-lg">
                <Droplets className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="font-extrabold text-xl font-arabic">{'نقاء RO'}</span>
                <span className="text-slate-400 text-sm ms-1">Lebanon</span>
              </div>
            </div>
            <p className="text-sky-400 text-sm font-semibold mb-1 font-arabic">
              نقاء الماء، نقاء الحياة
            </p>
            <p className="text-slate-500 text-xs italic mb-3">Pure Water, Pure Life</p>
            <p className={`text-slate-400 text-sm leading-relaxed mb-6 max-w-xs ${isRTL ? 'font-arabic text-right' : ''}`}>
              {t('footer.tagline')}
            </p>
            {/* Social */}
            <div className={`flex gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <a
                href={WA_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl bg-emerald-600 hover:bg-emerald-500 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-slate-700 hover:bg-pink-600 flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Instagram"
              >
                IG
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-xl bg-slate-700 hover:bg-blue-600 flex items-center justify-center transition-colors text-xs font-bold"
                aria-label="Facebook"
              >
                FB
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className={`font-bold text-white mb-4 ${isRTL ? 'font-arabic' : ''}`}>
              {t('footer.services')}
            </h3>
            <ul className="space-y-2.5">
              {[
                { key: 'footer.install', href: '#services' },
                { key: 'footer.maintain', href: '#services' },
                { key: 'footer.replace', href: '#services' },
              ].map(link => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className={`text-slate-400 hover:text-white text-sm transition-colors ${isRTL ? 'font-arabic' : ''}`}
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={`font-bold text-white mb-4 ${isRTL ? 'font-arabic' : ''}`}>
              {t('footer.contact')}
            </h3>
            <ul className="space-y-3">
              {[
                { icon: Phone, text: '+961 03 589 196' },
                { icon: MessageCircle, text: isRTL ? 'واتساب متاح' : 'WhatsApp available' },
                { icon: Clock, text: t('footer.hours') },
                { icon: MapPin, text: isRTL ? 'كل لبنان' : 'All Lebanon' },
              ].map((item, i) => {
                const Icon = item.icon
                return (
                  <li key={i} className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <Icon className="w-4 h-4 text-sky-400 flex-shrink-0" />
                    <span className={`text-slate-400 text-sm ${isRTL ? 'font-arabic' : ''}`}>{item.text}</span>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className={`text-slate-500 text-sm ${isRTL ? 'font-arabic' : ''}`}>
            {t('footer.copyright')}
          </p>
          <div className={`flex gap-5 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {['Privacy Policy', 'Terms of Service'].map(link => (
              <a key={link} href="#" className="text-slate-500 hover:text-white text-xs transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
