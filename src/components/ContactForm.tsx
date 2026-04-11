import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { MessageCircle, Phone, User, MapPin, Clock, Send } from 'lucide-react'
import { useLang } from '../contexts/LanguageContext'

const WA_BASE = "https://wa.me/96103589196?text="
const WA_DIRECT = `${WA_BASE}%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D8%8C%20%D8%A3%D8%B1%D9%8A%D8%AF%20%D9%85%D8%B9%D8%B1%D9%81%D8%A9%20%D8%A7%D9%84%D9%85%D8%B2%D9%8A%D8%AF%20%D8%B9%D9%86%20%D9%81%D9%84%D8%A7%D8%AA%D8%B1%20%D8%A7%D9%84%D9%85%D9%8A%D8%A7%D9%87%20RO%20%2F%20Hi%2C%20I%20want%20to%20learn%20more%20about%20RO%20water%20filters`

export default function ContactForm() {
  const { t, isRTL } = useLang()
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [form, setForm] = useState({ name: '', phone: '', area: '', time: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = isRTL ? 'الاسم مطلوب' : 'Name is required'
    if (!form.phone.trim()) e.phone = isRTL ? 'الهاتف مطلوب' : 'Phone is required'
    if (!form.area.trim()) e.area = isRTL ? 'المنطقة مطلوبة' : 'Area is required'
    return e
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    const msg = `مرحباً، أنا ${form.name} من ${form.area}. رقمي ${form.phone}. أريد حجز فحص مياه مجاني. الوقت المفضل: ${form.time || 'متى يناسبكم'}. / Hi, I'm ${form.name} from ${form.area}. My number is ${form.phone}. I'd like to book a free water test. Preferred time: ${form.time || 'anytime'}.`
    window.open(`${WA_BASE}${encodeURIComponent(msg)}`, '_blank')
  }

  const fields = [
    { key: 'name', icon: User, placeholder: t('cta.name'), type: 'text' },
    { key: 'phone', icon: Phone, placeholder: t('cta.phone'), type: 'tel' },
    { key: 'area', icon: MapPin, placeholder: t('cta.area'), type: 'text' },
    { key: 'time', icon: Clock, placeholder: t('cta.time'), type: 'text' },
  ]

  return (
    <section id="contact" dir={isRTL ? 'rtl' : 'ltr'} className="py-20 md:py-28 bg-gradient-to-br from-sky-600 to-sky-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-sky-500/20" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-500/20" />
      </div>

      <div ref={ref} className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className={`text-4xl md:text-5xl font-extrabold text-white mb-5 ${isRTL ? 'font-arabic' : ''}`}>
            {t('cta.title')}
          </h2>
          <p className={`text-lg text-white/80 max-w-xl mx-auto ${isRTL ? 'font-arabic' : ''}`}>
            {t('cta.sub')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl">
              <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-4 mb-6">
                  {fields.map(({ key, icon: Icon, placeholder, type }) => (
                    <div key={key}>
                      <div className={`relative flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={`absolute ${isRTL ? 'right-3' : 'left-3'} text-slate-400`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <input
                          type={type}
                          placeholder={placeholder}
                          value={form[key as keyof typeof form]}
                          onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                          className={`w-full ${isRTL ? 'pr-10 pl-4 text-right font-arabic' : 'pl-10 pr-4'} py-3.5 rounded-xl border ${errors[key] ? 'border-red-300 bg-red-50' : 'border-slate-200 bg-slate-50'} text-slate-800 text-sm font-medium focus:outline-none focus:border-sky-400 focus:bg-white transition-all`}
                        />
                      </div>
                      {errors[key] && (
                        <p className={`text-xs text-red-500 mt-1 ${isRTL ? 'text-right font-arabic' : ''}`}>
                          {errors[key]}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  className={`w-full flex items-center justify-center gap-2 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-bold text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}
                >
                  <Send className="w-5 h-5" />
                  {t('cta.submit')}
                </button>
              </form>
            </div>
          </motion.div>

          {/* Direct WhatsApp */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? -30 : 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="flex-1 bg-white/10 backdrop-blur-sm rounded-3xl p-6 md:p-8 border border-white/20 flex flex-col justify-between">
              <div>
                <div className={`text-white/70 text-sm font-semibold mb-3 ${isRTL ? 'font-arabic text-right' : ''}`}>
                  {t('cta.or')}
                </div>
                <a
                  href={WA_DIRECT}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 p-4 rounded-2xl bg-emerald-500 text-white font-bold text-base shadow-lg hover:bg-emerald-400 hover:-translate-y-0.5 transition-all mb-4 ${isRTL ? 'flex-row-reverse font-arabic' : ''}`}
                >
                  <MessageCircle className="w-6 h-6 flex-shrink-0" />
                  {t('cta.whatsapp')}
                </a>

                {/* Contact info */}
                <div className="space-y-3 mt-4">
                  {[
                    { icon: Phone, text: '+961 03 589 196', sub: isRTL ? 'سطح بشعت' : 'Sateh Bachat' },
                    { icon: Clock, text: isRTL ? 'الاثنين - السبت' : 'Mon - Sat', sub: isRTL ? '8ص - 7م' : '8AM - 7PM' },
                    { icon: MapPin, text: isRTL ? 'كل لبنان' : 'All Lebanon', sub: isRTL ? 'نصل إليك' : 'We come to you' },
                  ].map((item, i) => {
                    const Icon = item.icon
                    return (
                      <div key={i} className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        <div className={isRTL ? 'text-right' : ''}>
                          <div className="text-white font-semibold text-sm">{item.text}</div>
                          <div className={`text-white/60 text-xs ${isRTL ? 'font-arabic' : ''}`}>{item.sub}</div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: '🛡️', label: isRTL ? 'ضمان سنتين' : '2-Year Warranty' },
                { icon: '💯', label: isRTL ? 'ضمان 30 يوم' : '30-Day Guarantee' },
                { icon: '⭐', label: isRTL ? '500+ عميل' : '500+ Clients' },
              ].map((b, i) => (
                <div key={i} className="bg-white/10 rounded-2xl p-3 text-center border border-white/10">
                  <div className="text-2xl mb-1">{b.icon}</div>
                  <div className={`text-xs text-white/80 font-semibold ${isRTL ? 'font-arabic' : ''}`}>{b.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
