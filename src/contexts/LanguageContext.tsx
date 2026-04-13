import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Lang = 'en' | 'ar'

interface LanguageContextType {
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
  isRTL: boolean
}

const translations: Record<string, Record<string, string>> = {
  // Navbar
  'nav.home': { en: 'Home', ar: 'الرئيسية' },
  'nav.services': { en: 'Services', ar: 'الخدمات' },
  'nav.about': { en: 'Why Us', ar: 'لماذا نحن' },
  'nav.faq': { en: 'FAQ', ar: 'الأسئلة' },
  'nav.contact': { en: 'Contact', ar: 'تواصل' },
  'nav.cta': { en: 'Free Water Test', ar: 'فحص مجاني' },

  // Hero
  'hero.badge': { en: '🏆 نقاء RO | Naqaa RO — Lebanon\'s Trusted Specialists', ar: '🏆 نقاء RO — متخصصون موثوقون في فلاتر المياه بلبنان' },
  'hero.headline1': { en: 'Pure Water,', ar: 'نقاء الماء،' },
  'hero.headline2': { en: 'Pure Life', ar: 'نقاء الحياة' },
  'hero.headline3': { en: '— Starting Today', ar: '— ابتداءً من اليوم' },
  'hero.sub': { en: 'Lebanon\'s tap water contains bacteria, heavy metals & chemicals. Protect your family with a professional RO filtration system — installed in just 2-3 hours.', ar: 'مياه الصنبور في لبنان تحتوي على بكتيريا ومعادن ثقيلة ومواد كيميائية. احمِ عائلتك بنظام تصفية RO احترافي — يُركَّب خلال 2-3 ساعات فقط.' },
  'hero.cta1': { en: 'Get Free Water Test', ar: 'احصل على فحص مجاني' },
  'hero.cta2': { en: 'WhatsApp Us Now', ar: 'تواصل عبر واتساب' },
  'hero.stat1': { en: '500+ Families', ar: '500+ عائلة' },
  'hero.stat1sub': { en: 'Trust Us', ar: 'تثق بنا' },
  'hero.stat2': { en: '98%', ar: '98%' },
  'hero.stat2sub': { en: 'Satisfaction Rate', ar: 'معدل الرضا' },
  'hero.stat3': { en: '2-Year', ar: 'ضمان سنتين' },
  'hero.stat3sub': { en: 'Warranty', ar: 'على الجهاز' },
  'hero.stat4': { en: '99.9%', ar: '99.9%' },
  'hero.stat4sub': { en: 'Contaminants Removed', ar: 'إزالة الملوثات' },

  // Problem
  'problem.badge': { en: 'The Water Crisis in Lebanon', ar: 'أزمة المياه في لبنان' },
  'problem.title': { en: 'Is Your Tap Water Actually Safe?', ar: 'هل مياه الصنبور لديك آمنة فعلاً؟' },
  'problem.sub': { en: 'Lebanon ranks among the worst countries for drinking water quality. Your family may be consuming dangerous levels of contaminants every day.', ar: 'تُصنَّف لبنان ضمن أسوأ الدول من حيث جودة مياه الشرب. قد تتناول عائلتك ملوثات خطيرة يومياً دون أن تعلم.' },
  'problem.p1.title': { en: 'Bacteria & Parasites', ar: 'بكتيريا وطفيليات' },
  'problem.p1.desc': { en: 'Aging pipes breed E.coli, cholera & typhoid-causing bacteria', ar: 'الأنابيب القديمة تُولِّد بكتيريا القولونيات والكوليرا والتيفوئيد' },
  'problem.p2.title': { en: 'Heavy Metals', ar: 'معادن ثقيلة' },
  'problem.p2.desc': { en: 'Lead, mercury & arsenic from corroded pipes and industrial waste', ar: 'الرصاص والزئبق والزرنيخ من الأنابيب الصدئة والنفايات الصناعية' },
  'problem.p3.title': { en: 'Chemicals & Chlorine', ar: 'مواد كيميائية وكلور' },
  'problem.p3.desc': { en: 'Excess chlorine, pesticides & industrial chemicals in water supply', ar: 'كلور زائد ومبيدات حشرية ومواد كيميائية صناعية في شبكة المياه' },
  'problem.p4.title': { en: 'Sediment & Rust', ar: 'رواسب وصدأ' },
  'problem.p4.desc': { en: 'Visible particles, rust & sediment from Lebanon\'s deteriorating infrastructure', ar: 'جسيمات مرئية وصدأ ورواسب من البنية التحتية المتهالكة في لبنان' },
  'problem.stat1': { en: '90%', ar: '90%' },
  'problem.stat1label': { en: 'of Lebanese homes have unsafe drinking water', ar: 'من المنازل اللبنانية لديها مياه شرب غير آمنة' },
  'problem.stat2': { en: '$80+', ar: '+80$' },
  'problem.stat2label': { en: 'average monthly spend on bottled water per family', ar: 'متوسط الإنفاق الشهري على مياه الزجاجات لكل عائلة' },
  'problem.stat3': { en: '4x', ar: '4x' },
  'problem.stat3label': { en: 'more waterborne diseases since 2019', ar: 'أمراض بسبب المياه أكثر منذ 2019' },

  // Solution
  'solution.badge': { en: 'The Solution', ar: 'الحل' },
  'solution.title': { en: 'How RO Filtration Protects Your Family', ar: 'كيف تحمي تصفية RO عائلتك' },
  'solution.sub': { en: 'Reverse Osmosis uses a semi-permeable membrane to remove 99.9% of contaminants — delivering hospital-grade pure water from your tap.', ar: 'يستخدم التناضح العكسي غشاءً شبه نافذ لإزالة 99.9% من الملوثات — ليوفر مياهاً نقية بمستوى المستشفيات من صنبورك مباشرة.' },
  'solution.s1': { en: 'Sediment Filter', ar: 'فلتر الرواسب' },
  'solution.s1d': { en: 'Removes particles, rust & sediment', ar: 'يزيل الجسيمات والصدأ والرواسب' },
  'solution.s2': { en: 'Pre-Carbon Filter', ar: 'فلتر الكربون الأولي' },
  'solution.s2d': { en: 'Removes chlorine & organic compounds', ar: 'يزيل الكلور والمركبات العضوية' },
  'solution.s3': { en: 'RO Membrane', ar: 'غشاء التناضح العكسي' },
  'solution.s3d': { en: 'Removes 99.9% of all contaminants', ar: 'يزيل 99.9% من جميع الملوثات' },
  'solution.s4': { en: 'Post-Carbon Filter', ar: 'فلتر الكربون النهائي' },
  'solution.s4d': { en: 'Polishes taste & removes odors', ar: 'يُحسِّن الطعم ويزيل الروائح' },
  'solution.s5': { en: 'Mineral Enhancement', ar: 'إضافة المعادن' },
  'solution.s5d': { en: 'Adds healthy minerals back to water', ar: 'يُعيد المعادن الصحية إلى الماء' },
  'solution.benefit1': { en: 'Crystal clear water', ar: 'مياه نقية كالكريستال' },
  'solution.benefit2': { en: 'No more plastic bottles', ar: 'لا مزيد من زجاجات البلاستيك' },
  'solution.benefit3': { en: 'Better-tasting food & drinks', ar: 'طعام ومشروبات بنكهة أفضل' },
  'solution.benefit4': { en: 'Safe for babies & children', ar: 'آمن للأطفال والرضّع' },

  // Services
  'services.badge': { en: 'Our Services', ar: 'خدماتنا' },
  'services.title': { en: 'Everything You Need for Pure Water', ar: 'كل ما تحتاجه لمياه نقية' },
  'services.s1.title': { en: 'Installation', ar: 'التركيب' },
  'services.s1.desc': { en: 'Professional under-sink RO system installation in 2-3 hours. Includes free water quality test and system demo.', ar: 'تركيب احترافي لنظام RO تحت الحوض خلال 2-3 ساعات. يشمل فحص جودة المياه المجاني وشرح النظام.' },
  'services.s2.title': { en: 'Maintenance', ar: 'الصيانة' },
  'services.s2.desc': { en: 'Annual maintenance plans to keep your system running perfectly. Includes system check, cleaning & performance test.', ar: 'خطط صيانة سنوية لإبقاء نظامك يعمل بشكل مثالي. تشمل فحص النظام والتنظيف واختبار الأداء.' },
  'services.s3.title': { en: 'Filter Replacement', ar: 'تبديل الفلاتر' },
  'services.s3.desc': { en: 'Genuine OEM filters replaced by certified technicians. We remind you when it\'s time — never forget a filter change.', ar: 'فلاتر أصلية تُستبدل من قِبَل فنيين معتمدين. نُذكِّرك عند الموعد — لا تنسَ تبديل الفلتر أبداً.' },
  'services.learn': { en: 'Learn More', ar: 'اعرف أكثر' },

  // Why Us
  'whyus.badge': { en: 'Why Choose Us', ar: 'لماذا تختارنا' },
  'whyus.title': { en: 'Lebanon\'s Most Trusted Water Filter Team', ar: 'أكثر فريق موثوق لفلاتر المياه في لبنان' },
  'whyus.sub': { en: 'We\'re not just sellers — we\'re water quality specialists committed to your family\'s health.', ar: 'لسنا مجرد بائعين — نحن متخصصون في جودة المياه ملتزمون بصحة عائلتك.' },
  'whyus.f1': { en: '500+ Happy Families', ar: '+500 عائلة سعيدة' },
  'whyus.f1d': { en: 'Trusted by hundreds of Lebanese families across all regions', ar: 'تثق بنا مئات العائلات اللبنانية في جميع المناطق' },
  'whyus.f2': { en: '2-Year Warranty', ar: 'ضمان سنتين' },
  'whyus.f2d': { en: 'Full warranty on system and parts — we stand behind our work', ar: 'ضمان كامل على النظام والقطع — نقف وراء عملنا' },
  'whyus.f3': { en: 'Certified Technicians', ar: 'فنيون معتمدون' },
  'whyus.f3d': { en: 'Factory-trained specialists with 5+ years experience', ar: 'متخصصون مدرَّبون من المصنع بخبرة +5 سنوات' },
  'whyus.f4': { en: 'Same-Day Service', ar: 'خدمة في نفس اليوم' },
  'whyus.f4d': { en: 'Emergency maintenance available 7 days a week', ar: 'صيانة طارئة متاحة 7 أيام في الأسبوع' },
  'whyus.f5': { en: '30-Day Guarantee', ar: 'ضمان 30 يوماً' },
  'whyus.f5d': { en: 'Not satisfied? Full refund — no questions asked', ar: 'غير راضٍ؟ استرداد كامل — دون أسئلة' },
  'whyus.f6': { en: 'Original Filters Only', ar: 'فلاتر أصلية فقط' },
  'whyus.f6d': { en: 'We only use genuine OEM filters — never cheap knock-offs', ar: 'نستخدم فلاتر أصلية فقط — لا بدائل رخيصة' },

  // Pricing
  'pricing.badge': { en: 'Smart Investment', ar: 'استثمار ذكي' },
  'pricing.title': { en: 'Save Hundreds of Dollars Every Year', ar: 'وفِّر مئات الدولارات كل عام' },
  'pricing.sub': { en: 'Compare the real cost of bottled water vs. an RO system. The numbers speak for themselves.', ar: 'قارن التكلفة الحقيقية لمياه الزجاجات مقابل نظام RO. الأرقام تتحدث بنفسها.' },
  'pricing.bottled': { en: 'Bottled Water', ar: 'مياه الزجاجات' },
  'pricing.ro': { en: 'RO System', ar: 'نظام RO' },
  'pricing.monthly': { en: '/month', ar: '/شهر' },
  'pricing.year1': { en: 'Year 1 Cost', ar: 'تكلفة السنة الأولى' },
  'pricing.year2': { en: 'Year 2 Cost', ar: 'تكلفة السنة الثانية' },
  'pricing.savings': { en: 'Your savings', ar: 'توفيرك' },
  'pricing.roi': { en: 'ROI in 6-12 months', ar: 'عائد الاستثمار في 6-12 شهراً' },
  'pricing.finance': { en: 'Financing available — ask about monthly payment plans', ar: 'التمويل متاح — اسأل عن خطط الدفع الشهري' },

  // FAQ
  'faq.badge': { en: 'Frequently Asked Questions', ar: 'الأسئلة الشائعة' },
  'faq.title': { en: 'Everything You Want to Know', ar: 'كل ما تريد معرفته' },
  'faq.q1': { en: 'How does an RO water filter work?', ar: 'كيف يعمل فلتر مياه RO؟' },
  'faq.a1': { en: 'Reverse Osmosis (RO) forces water through a semi-permeable membrane with pores so tiny (0.0001 microns) that contaminants, bacteria, viruses, heavy metals, and chemicals are physically blocked. The result is water that is 99.9% pure.', ar: 'يضخ التناضح العكسي الماء عبر غشاء شبه نافذ بمسام صغيرة جداً (0.0001 ميكرون) تحجب الملوثات والبكتيريا والفيروسات والمعادن الثقيلة والمواد الكيميائية. النتيجة مياه بنقاء 99.9%.' },
  'faq.q2': { en: 'Is RO water safe for my children?', ar: 'هل مياه RO آمنة لأطفالي؟' },
  'faq.a2': { en: 'Absolutely. RO water is recommended by pediatricians for preparing baby formula and is used in hospitals worldwide. Our 5-stage system also adds back essential minerals to ensure the water is not only pure but also healthy.', ar: 'بالتأكيد. يوصي أطباء الأطفال بمياه RO لتحضير حليب الأطفال وتُستخدم في المستشفيات حول العالم. نظامنا المكوّن من 5 مراحل يُعيد أيضاً المعادن الأساسية لضمان أن المياه ليست نقية فحسب بل صحية.' },
  'faq.q3': { en: 'How much does the system cost?', ar: 'كم تكلفة النظام؟' },
  'faq.a3': { en: 'Our systems start at competitive prices and pay for themselves within 6-12 months compared to buying bottled water. Contact us via WhatsApp for a personalized quote based on your home size and needs.', ar: 'تبدأ أسعار أنظمتنا بأسعار تنافسية وتسترد تكلفتها في 6-12 شهراً مقارنةً بشراء مياه الزجاجات. تواصل معنا عبر واتساب للحصول على عرض سعر مخصص بناءً على حجم منزلك واحتياجاتك.' },
  'faq.q4': { en: 'How long does installation take?', ar: 'كم يستغرق التركيب؟' },
  'faq.a4': { en: 'A standard under-sink installation takes 2-3 hours. Our technician will arrive at your scheduled time, perform the installation, test the system, and walk you through how to use it — all in one visit.', ar: 'يستغرق التركيب القياسي تحت الحوض 2-3 ساعات. يصل فنيّنا في الموعد المحدد، ويقوم بالتركيب وفحص النظام وشرح طريقة استخدامه — كل ذلك في زيارة واحدة.' },
  'faq.q5': { en: 'How often do filters need to be replaced?', ar: 'كم مرة يجب تبديل الفلاتر؟' },
  'faq.a5': { en: 'Pre and post-carbon filters should be replaced every 6-12 months. The RO membrane lasts 2-3 years with normal use. We provide reminders and offer competitive filter replacement prices with certified technicians.', ar: 'يجب استبدال الفلاتر الكربونية الأولية والنهائية كل 6-12 شهراً. يدوم غشاء RO 2-3 سنوات مع الاستخدام العادي. نوفر تذكيرات ونقدم أسعاراً تنافسية لتبديل الفلاتر مع فنيين معتمدين.' },
  'faq.q6': { en: 'Does RO remove beneficial minerals?', ar: 'هل يُزيل RO المعادن المفيدة؟' },
  'faq.a6': { en: 'Our 5-stage system includes a mineralization stage that adds back calcium, magnesium, and potassium at optimal levels. You get ultra-pure water with the right mineral balance for healthy drinking.', ar: 'يتضمن نظامنا المكوّن من 5 مراحل مرحلة تمعدن تُعيد الكالسيوم والمغنيسيوم والبوتاسيوم بمستويات مثالية. تحصل على مياه نقية جداً مع توازن معدني صحي مناسب للشرب.' },
  'faq.q7': { en: 'What areas do you service?', ar: 'ما هي المناطق التي تخدمونها؟' },
  'faq.a7': { en: 'We are based in Tripoli and serve all of North Lebanon — from Chekka and Batroun in the south to Deir Ammar in the north, including Tripoli, El Mina, Anfeh, Qalamoun, Koura, Zghorta, Ehden, and Bcharre. Contact us to confirm availability in your area.', ar: 'نحن مقيمون في طرابلس ونخدم كل شمال لبنان — من شكا والبترون جنوباً إلى دير عمار شمالاً، بما في ذلك طرابلس والميناء وانفة والقلمون والكورة وزغرتا وإهدن وبشري. تواصل معنا للتأكد من التوفر في منطقتك.' },
  'faq.q8': { en: 'What warranty do you offer?', ar: 'ما هو الضمان الذي تقدمونه؟' },
  'faq.a8': { en: 'We provide a 2-year comprehensive warranty on the system and all parts, plus a 30-day money-back guarantee. If you\'re not completely satisfied within 30 days, we\'ll refund your full payment.', ar: 'نقدم ضماناً شاملاً لمدة سنتين على النظام وجميع القطع، بالإضافة إلى ضمان استرداد الأموال خلال 30 يوماً. إذا لم تكن راضياً تماماً خلال 30 يوماً، سنُعيد إليك دفعتك كاملة.' },
  'faq.q9': { en: 'Can the system be connected to the refrigerator?', ar: 'هل يمكن توصيل النظام بالثلاجة؟' },
  'faq.a9': { en: 'Yes! We can connect your RO system to your refrigerator\'s water and ice dispenser, ensuring pure water for all your kitchen needs. Ask about this add-on during your installation.', ar: 'نعم! يمكننا توصيل نظام RO بموزع الماء والثلج في ثلاجتك لضمان مياه نقية لجميع احتياجاتك في المطبخ. اسأل عن هذه الإضافة أثناء التركيب.' },
  'faq.q10': { en: 'How much water does an RO system waste?', ar: 'كم من الماء يهدر نظام RO؟' },
  'faq.a10': { en: 'Modern RO systems have improved significantly. Our systems are designed to minimize waste — typically producing 1 liter of pure water for every 3 liters processed, compared to older systems that wasted 4-5 liters.', ar: 'تحسّنت أنظمة RO الحديثة بشكل كبير. أنظمتنا مصممة لتقليل الهدر — تنتج عادةً 1 لتر من الماء النقي لكل 3 لترات معالَجة، مقارنةً بالأنظمة القديمة التي كانت تهدر 4-5 لترات.' },

  // Testimonials
  'testimonials.badge': { en: 'What Our Customers Say', ar: 'ماذا يقول عملاؤنا' },
  'testimonials.title': { en: 'Real Families, Real Results', ar: 'عائلات حقيقية، نتائج حقيقية' },

  // Service Areas
  'areas.badge': { en: 'Service Coverage', ar: 'نطاق الخدمة' },
  'areas.title': { en: 'We Serve North Lebanon', ar: 'نخدم شمال لبنان' },
  'areas.sub': { en: 'Based in Tripoli, we cover the entire North Lebanon region — from Chekka in the south to Deir Ammar in the north.', ar: 'مقرّنا في طرابلس، نغطي منطقة شمال لبنان بأكملها — من شكا جنوباً إلى دير عمار شمالاً.' },

  // CTA
  'cta.title': { en: 'Ready for Pure, Safe Water?', ar: 'مستعد لمياه نقية وآمنة؟' },
  'cta.sub': { en: 'Join 500+ Lebanese families who already enjoy unlimited clean water. Get your free water quality test today.', ar: 'انضم إلى +500 عائلة لبنانية تستمتع بالفعل بمياه نقية غير محدودة. احصل على فحص جودة المياه المجاني اليوم.' },
  'cta.name': { en: 'Your Name', ar: 'اسمك' },
  'cta.phone': { en: 'Phone Number', ar: 'رقم الهاتف' },
  'cta.area': { en: 'Your Area', ar: 'منطقتك' },
  'cta.time': { en: 'Preferred Time', ar: 'الوقت المفضل' },
  'cta.submit': { en: 'Book Free Water Test', ar: 'احجز فحص مياه مجاني' },
  'cta.or': { en: 'Or contact us directly on WhatsApp', ar: 'أو تواصل معنا مباشرة عبر واتساب' },
  'cta.whatsapp': { en: 'Chat on WhatsApp', ar: 'تحدث عبر واتساب' },

  // Footer
  'footer.tagline': { en: 'Pure Water, Pure Life — serving Lebanese families since 2018.', ar: 'نقاء الماء، نقاء الحياة — نخدم العائلات اللبنانية منذ 2018.' },
  'footer.services': { en: 'Services', ar: 'الخدمات' },
  'footer.install': { en: 'Installation', ar: 'التركيب' },
  'footer.maintain': { en: 'Maintenance', ar: 'الصيانة' },
  'footer.replace': { en: 'Filter Replacement', ar: 'تبديل الفلاتر' },
  'footer.contact': { en: 'Contact', ar: 'تواصل' },
  'footer.hours': { en: 'Mon–Sat: 8AM – 7PM', ar: 'الاثنين–السبت: 8ص – 7م' },
  'footer.copyright': { en: '© 2024 نقاء RO | Naqaa RO Lebanon. All rights reserved.', ar: '© 2024 نقاء RO لبنان. جميع الحقوق محفوظة.' },
  'footer.whatsapp': { en: 'WhatsApp', ar: 'واتساب' },

  // WhatsApp
  'wa.tooltip': { en: 'Chat on WhatsApp', ar: 'تحدث عبر واتساب' },
}

function t(lang: Lang) {
  return (key: string): string => {
    const entry = translations[key]
    if (!entry) return key
    return entry[lang] || entry['en'] || key
  }
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: t('en'),
  isRTL: false,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const stored = localStorage.getItem('naqaaro-lang') as Lang | null
    return stored === 'ar' ? 'ar' : 'en'
  })

  useEffect(() => {
    document.documentElement.setAttribute('lang', lang)
    document.documentElement.setAttribute('dir', 'ltr')
    localStorage.setItem('naqaaro-lang', lang)
  }, [lang])

  const setLang = (l: Lang) => setLangState(l)

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: t(lang), isRTL: lang === 'ar' }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}
