// The page's words in Arabic (the main page, /) and English (/en/).
// Every fact here comes from the client's earlier site; nothing is invented.

export type Lang = 'ar' | 'en'

// WhatsApp needs the international number without the trunk 0: +961 3 589 196.
const WA_NUMBER = '9613589196'
const waText = (t: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`

export interface Row { name: string; line: string; value: string }
export interface Step { title: string; line: string; img: string; alt: string; pos?: string }
export interface Qa { q: string; a: string }

export interface Copy {
  skip: string
  navLabel: string
  menu: string
  nav: { services: string; steps: string; area: string; faq: string }
  otherLang: { label: string; href: string; hreflang: Lang }
  action: string
  waHref: string
  hero: {
    notice: string
    h1: string
    lead: string
    secondary: string
    floatLabel: string
    floatValue: string
    floatTitle: string
    alt: string
  }
  services: { h2: string; muted: string; rows: Row[]; alt: string }
  promise: { label: string; before: string; strong: string; after: string }
  steps: { h2: string; muted: string; items: Step[] }
  area: { h2: string; line: string; limit: string; towns: string[]; hoursTitle: string; days: string; hours: string; alt: string }
  faq: { h2: string; line: string; items: Qa[]; alt: string }
  close: { h2: string; line: string }
  footer: {
    lede: string
    colServices: string
    colPage: string
    colContact: string
    links: { test: string; install: string; upkeep: string }
    phoneLabel: string
    phone: string
    rights: string
    credits: string
  }
  bar: string
}

export const copy: Record<Lang, Copy> = {
  ar: {
    skip: 'انتقل إلى المحتوى',
    navLabel: 'القائمة الرئيسية',
    menu: 'القائمة',
    nav: { services: 'الخدمات', steps: 'الخطوات', area: 'المناطق', faq: 'الأسئلة' },
    otherLang: { label: 'English', href: '/en/', hreflang: 'en' },
    action: 'راسلنا على واتساب',
    waHref: waText('مرحباً، أريد معرفة المزيد عن فلاتر المياه RO'),
    hero: {
      notice: 'نعمل من الاثنين إلى السبت، 8 صباحاً حتى 7 مساءً',
      h1: 'فلاتر مياه RO للبيوت في شمال لبنان',
      lead: 'نركّب نظام تنقية من خمس مراحل تحت مغسلة المطبخ خلال 2 إلى 3 ساعات، بعد فحص مجاني لمياهك. الضمان سنتان على الجهاز والقطع.',
      secondary: 'شاهد الخدمات',
      floatLabel: 'فحص المياه',
      floatValue: 'مجاني',
      floatTitle: 'نقيس مياه حنفيتك قبل أن نقترح أي نظام',
      alt: 'كوب يمتلئ بالماء من حنفية الفلتر فوق مغسلة المطبخ',
    },
    services: {
      h2: 'خدماتنا لفلاتر RO.',
      muted: 'السعر حسب البيت، ونرسله بعد الفحص.',
      rows: [
        { name: 'فحص المياه', line: 'نقيس الأملاح الذائبة في مياه حنفيتك ونشرح لك النتيجة.', value: 'مجاني' },
        { name: 'التركيب', line: 'حنفية على المغسلة والفلاتر تحتها، ووصلة للبرّاد إن أردت.', value: '2 إلى 3 ساعات' },
        { name: 'الصيانة السنوية', line: 'فحص النظام وتنظيفه واختبار أدائه في زيارة واحدة.', value: 'مرة في السنة' },
        { name: 'تبديل الفلاتر', line: 'فلاتر أصلية فقط، يبدّلها فنّي يعرف نظامك.', value: 'عند الموعد' },
      ],
      alt: 'نظام تنقية مياه مركّب في الخزانة تحت مغسلة مطبخ',
    },
    promise: {
      label: 'منذ 2018 في شمال لبنان',
      before: 'نقاء الماء، نقاء الحياة. نفحص مياه بيتك مجاناً، ونركّب النظام في زيارة واحدة، ونبقى معك على واتساب عند كل ',
      strong: 'تبديل فلتر',
      after: ' بعد ذلك.',
    },
    steps: {
      h2: 'من الرسالة إلى الكوب في 3 خطوات.',
      muted: 'زيارة للفحص، وزيارة للتركيب.',
      items: [
        { title: 'نفحص مياه الحنفية', line: 'نقرأ نسبة الأملاح الذائبة أمامك، ونقول لك إن كان بيتك يحتاج النظام.', img: 'f43332401', alt: 'جهاز قياس الأملاح الذائبة في كوب ماء', pos: '50% 30%' },
        { title: 'نركّب النظام تحت المغسلة', line: 'نوصل المراحل الخمس ونجرّب الحنفية الجديدة قبل أن نغادر.', img: 'f197019690', alt: 'يد فنّي تشدّ وصلة مياه بالكمّاشة', pos: '50% 45%' },
        { title: 'نذكّرك بموعد الفلاتر', line: 'رسالة على واتساب حين يقترب موعد التبديل، فلا يفوتك.', img: 'f196043605', alt: 'ماء صافٍ ينزل من حنفية مطبخ', pos: '50% 40%' },
      ],
    },
    area: {
      h2: 'نخدم شمال لبنان من طرابلس.',
      line: 'من شكا والبترون جنوباً حتى دير عمار شمالاً.',
      limit: 'خارج الشمال لا نركّب حالياً.',
      towns: ['طرابلس', 'الميناء', 'القلمون', 'أنفه', 'شكا', 'البترون', 'الكورة', 'زغرتا', 'إهدن', 'بشرّي', 'دير عمار'],
      hoursTitle: 'ساعات العمل',
      days: 'الاثنين إلى السبت',
      hours: '8:00 – 19:00',
      alt: 'مباني طرابلس من الأعلى باتجاه البحر',
    },
    faq: {
      h2: 'أسئلة عن فلاتر RO',
      line: 'سؤالك ليس هنا؟ اكتبه لنا على واتساب.',
      alt: 'فلتر مياه مستعمل عليه رواسب الصدأ بعد أشهر من الاستعمال',
      items: [
        { q: 'كيف يعمل فلتر RO؟', a: 'يمرّ الماء بخمس مراحل: فلتر للرواسب، ثم كربون يزيل الكلور، ثم غشاء التناضح العكسي، ثم كربون نهائي للطعم، ثم مرحلة تعيد المعادن.' },
        { q: 'هل يزيل النظام المعادن المفيدة؟', a: 'الغشاء يزيلها مع الملوّثات، لذلك تعيد المرحلة الخامسة الكالسيوم والمغنيسيوم والبوتاسيوم إلى الماء.' },
        { q: 'كم مرة أبدّل الفلاتر؟', a: 'فلاتر الكربون كل 6 إلى 12 شهراً، وغشاء RO كل سنتين إلى ثلاث مع الاستعمال العادي.' },
        { q: 'كم يهدر النظام من الماء؟', a: 'ينتج لتراً من الماء النقي لكل 3 لترات تمرّ فيه. الباقي يخرج إلى المجرور مع الأملاح.' },
        { q: 'ما الضمان؟', a: 'سنتان على الجهاز وكل القطع. وإن لم تكن راضياً خلال 30 يوماً نعيد لك المبلغ كاملاً.' },
        { q: 'كم السعر؟', a: 'يختلف حسب البيت وضغط المياه. نعطيك السعر بعد الفحص المجاني، قبل أي تركيب.' },
      ],
    },
    close: {
      h2: 'اسألنا عن فلتر لبيتك',
      line: 'نعمل من الاثنين إلى السبت، 8 صباحاً حتى 7 مساءً',
    },
    footer: {
      lede: 'تركيب وصيانة فلاتر مياه RO للبيوت في شمال لبنان.',
      colServices: 'الخدمات',
      colPage: 'الصفحة',
      colContact: 'تواصل',
      links: { test: 'فحص المياه', install: 'التركيب', upkeep: 'الصيانة' },
      phoneLabel: 'اتصل بنا',
      phone: '+961 3 589 196',
      rights: 'نقاء RO',
      credits: 'الصور من ويكيميديا كومنز',
    },
    bar: 'إجراءات سريعة',
  },

  en: {
    skip: 'Skip to content',
    navLabel: 'Main',
    menu: 'Menu',
    nav: { services: 'Services', steps: 'Steps', area: 'Areas', faq: 'Questions' },
    otherLang: { label: 'العربية', href: '/', hreflang: 'ar' },
    action: 'Message us on WhatsApp',
    waHref: waText('Hello, I would like to know more about RO water filters'),
    hero: {
      notice: 'Open Monday to Saturday, 8 am to 7 pm',
      h1: 'RO water filters for homes in North Lebanon',
      lead: 'We fit a five-stage filter under your kitchen sink in 2 to 3 hours, after a free test of your water. Two-year warranty on the unit and parts.',
      secondary: 'See the services',
      floatLabel: 'Water test',
      floatValue: 'Free',
      floatTitle: 'We measure your tap water before we suggest a system',
      alt: 'A glass filling with water from a filter tap over a kitchen sink',
    },
    services: {
      h2: 'Our RO filter services.',
      muted: 'Prices depend on the home; we send yours after the test.',
      rows: [
        { name: 'Water test', line: 'We measure the dissolved salts in your tap water and explain the reading.', value: 'Free' },
        { name: 'Installation', line: 'A tap on the sink, the filters below it, and a line to your fridge if you want one.', value: '2 to 3 hours' },
        { name: 'Yearly service', line: 'System check, cleaning and a performance test in one visit.', value: 'Once a year' },
        { name: 'Filter change', line: 'Original filters only, changed by a technician who knows your system.', value: 'When due' },
      ],
      alt: 'A water filter system fitted in the cupboard under a kitchen sink',
    },
    promise: {
      label: 'In North Lebanon since 2018',
      before: 'Pure water, pure life. We test your water for free, fit the system in one visit, and stay on WhatsApp for every ',
      strong: 'filter change',
      after: ' after that.',
    },
    steps: {
      h2: 'From message to glass in 3 steps.',
      muted: 'One visit to test, one to install.',
      items: [
        { title: 'Test your tap water', line: 'We read the dissolved salts in front of you and tell you if your home needs the system.', img: 'f43332401', alt: 'A dissolved-solids meter in a glass of water', pos: '50% 30%' },
        { title: 'Fit the system under the sink', line: 'We connect all five stages and try the new tap before we leave.', img: 'f197019690', alt: 'A technician’s hand tightening a water connection with pliers', pos: '50% 45%' },
        { title: 'Remind you when filters are due', line: 'A WhatsApp message when the change is close, so it never slips.', img: 'f196043605', alt: 'Clear water running from a kitchen tap', pos: '50% 40%' },
      ],
    },
    area: {
      h2: 'We cover North Lebanon from Tripoli.',
      line: 'From Chekka and Batroun in the south to Deir Ammar in the north.',
      limit: 'Outside the North we do not install for now.',
      towns: ['Tripoli', 'El Mina', 'Qalamoun', 'Anfeh', 'Chekka', 'Batroun', 'Koura', 'Zgharta', 'Ehden', 'Bcharre', 'Deir Ammar'],
      hoursTitle: 'Opening hours',
      days: 'Monday to Saturday',
      hours: '8:00 – 19:00',
      alt: 'Tripoli’s buildings seen from above, towards the sea',
    },
    faq: {
      h2: 'Questions about RO filters',
      line: 'Not here? Write it to us on WhatsApp.',
      alt: 'A used water filter cartridge coated in rust after months of use',
      items: [
        { q: 'How does an RO filter work?', a: 'Water passes five stages: a sediment filter, carbon that removes chlorine, the reverse osmosis membrane, a final carbon for taste, then a stage that adds minerals back.' },
        { q: 'Does it remove healthy minerals?', a: 'The membrane removes them with the contaminants, so the fifth stage adds calcium, magnesium and potassium back.' },
        { q: 'How often do filters need changing?', a: 'Carbon filters every 6 to 12 months; the RO membrane every 2 to 3 years with normal use.' },
        { q: 'How much water does it waste?', a: 'It makes 1 litre of pure water for every 3 litres that pass through. The rest drains away with the salts.' },
        { q: 'What is the warranty?', a: 'Two years on the unit and all parts. If you are not happy within 30 days, we refund the full amount.' },
        { q: 'How much does it cost?', a: 'It depends on the home and the water pressure. You get the price after the free test, before anything is fitted.' },
      ],
    },
    close: {
      h2: 'Ask us about a filter for your home',
      line: 'Open Monday to Saturday, 8 am to 7 pm',
    },
    footer: {
      lede: 'RO water filter installation and service for homes in North Lebanon.',
      colServices: 'Services',
      colPage: 'This page',
      colContact: 'Contact',
      links: { test: 'Water test', install: 'Installation', upkeep: 'Yearly service' },
      phoneLabel: 'Call us',
      phone: '+961 3 589 196',
      rights: 'Naqaa RO',
      credits: 'Photographs via Wikimedia Commons',
    },
    bar: 'Quick actions',
  },
}

export const TEL_HREF = 'tel:+9613589196'
