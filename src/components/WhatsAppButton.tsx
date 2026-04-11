import { useState } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const WA_LINK = "https://wa.me/96103589196?text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20%D9%81%D9%84%D8%A7%D8%AA%D8%B1%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20RO%20%2F%20Hi%2C%20I%20want%20to%20learn%20more%20about%20RO%20water%20filters"

export default function WhatsAppButton() {
  const { t, isRTL } = useLang()
  const [dismissed, setDismissed] = useState(false)
  const [showPopup, setShowPopup] = useState(true)

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3"
      style={{ direction: 'ltr' }}
    >
      {/* Popup tooltip */}
      {showPopup && !dismissed && (
        <div className="relative bg-white rounded-2xl shadow-2xl p-4 max-w-[220px] border border-slate-100 animate-fadeInUp">
          {/* Close */}
          <button
            onClick={() => setShowPopup(false)}
            className="absolute top-2 right-2 w-5 h-5 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            aria-label="Close"
          >
            <X className="w-3 h-3 text-slate-500" />
          </button>

          {/* Avatar */}
          <div className="flex items-start gap-3 mb-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white font-bold text-base flex-shrink-0">
              S
            </div>
            <div>
              <div className="font-bold text-slate-800 text-sm">Sateh Bachat</div>
              <div className="text-xs text-emerald-500 font-semibold flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
                Online
              </div>
            </div>
          </div>

          <p className={`text-sm text-slate-600 leading-snug ${isRTL ? 'font-arabic text-right' : ''}`}>
            {isRTL
              ? 'مرحباً! هل لديك أسئلة عن فلاتر المياه؟ تحدث معي الآن 💧'
              : 'Hi! Questions about water filters? Chat with me now 💧'}
          </p>

          {/* Arrow */}
          <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white border-b border-r border-slate-100 rotate-45" />
        </div>
      )}

      {/* Main button */}
      <div className="relative">
        {/* Pulse rings */}
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-30" />
        <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-20" style={{ animationDelay: '0.5s' }} />

        <a
          href={WA_LINK}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setDismissed(true)}
          aria-label={t('wa.tooltip')}
          className="relative flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500 hover:bg-emerald-400 shadow-2xl shadow-emerald-500/40 hover:shadow-emerald-500/60 hover:scale-110 transition-all"
        >
          <MessageCircle className="w-8 h-8 text-white" strokeWidth={1.8} />
        </a>
      </div>
    </div>
  )
}
