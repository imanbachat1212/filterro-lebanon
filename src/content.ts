// The page's words in Arabic (the main page, /) and English (/en/).
// Facts come from the client's earlier site and the 3D brief (name, tagline, the five stages).

export type Lang = 'ar' | 'en'

// WhatsApp needs the international number without the trunk 0: 03 589 196 is +961 3 589 196.
const WA_NUMBER = '9613589196'
const waText = (t: string) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(t)}`
export const TEL_HREF = 'tel:+9613589196'
export const PHONE = '03 589 196'

export interface Step { title: string; line: string; img: string; alt: string; pos?: string }
export interface Qa { q: string; a: string }
export interface Stage { name: string; line: string }
export interface Service { icon: 'install' | 'maintain' | 'filters'; name: string; line: string; fact: string }

export interface Copy {
  name: string
  skip: string
  navLabel: string
  menu: string
  nav: { how: string; services: string; area: string; faq: string }
  otherLang: { label: string; href: string; hreflang: Lang }
  action: string
  waHref: string
  hero: { notice: string; h1: string; h1Sub: string; lead: string; secondary: string; stillAlt: string }
  clarity: {
    h2: string
    before: { label: string; title: string; line: string }
    after: { label: string; title: string; line: string }
    listLabel: string
    contaminants: string[]
  }
  ro: { h2: string; muted: string; stageWord: string; outLabel: string; stages: Stage[]; out: Stage; stillAlt: string }
  services: { h2: string; muted: string; items: Service[] }
  steps: { h2: string; muted: string; items: Step[] }
  area: { h2: string; line: string; limit: string; towns: string[]; hoursTitle: string; days: string; hours: string; alt: string }
  faq: { h2: string; line: string; items: Qa[]; alt: string }
  close: { h2: string; line: string; phoneLabel: string }
  footer: {
    lede: string
    colServices: string
    colPage: string
    colContact: string
    links: { install: string; maintain: string }
    credits: string
  }
  bar: string
  motion: { pause: string; play: string }
}

export const copy: Record<Lang, Copy> = {
  ar: {
    name: 'نقاء للمياه',
    skip: 'انتقل إلى المحتوى',
    navLabel: 'القائمة الرئيسية',
    menu: 'القائمة',
    nav: { how: 'كيف نعمل', services: 'الخدمات', area: 'المناطق', faq: 'الأسئلة' },
    otherLang: { label: 'English', href: '/en/', hreflang: 'en' },
    action: 'اطلب الآن عبر واتساب',
    waHref: waText('مرحباً، أريد معرفة المزيد عن فلاتر المياه RO'),
    hero: {
      notice: 'نعمل من الاثنين إلى السبت، 8 صباحاً حتى 7 مساءً',
      h1: 'مياه أنقى لحياة أفضل',
      h1Sub: 'فلاتر مياه RO للبيوت في شمال لبنان',
      lead: 'نركّب نظام تنقية من خمس مراحل تحت مغسلة المطبخ خلال 2 إلى 3 ساعات، بعد فحص مجاني لمياهك. الضمان سنتان على الجهاز والقطع.',
      secondary: 'اكتشف كيف نعمل',
      stillAlt: 'كوب ماء صافٍ',
    },
    clarity: {
      h2: 'من مياه عكرة إلى مياه صافية',
      before: { label: 'قبل الفلتر', title: 'ما قد تحمله مياه الحنفية', line: 'صدأ من الأنابيب، وكلس، وكلور، ورمل، وأملاح ذائبة لا تراها العين.' },
      after: { label: 'بعد الفلتر', title: 'ماء صافٍ للشرب والطبخ', line: 'خمس مراحل تحت المغسلة تحجز كل ذلك قبل أن يصل إلى كوبك.' },
      listLabel: 'ما يحجزه الفلتر',
      contaminants: ['صدأ', 'كلس', 'كلور', 'رمل', 'أملاح'],
    },
    ro: {
      h2: 'نظام التنقية بخمس مراحل',
      muted: 'مرحلة بعد مرحلة، تحت مغسلة المطبخ.',
      stageWord: 'المرحلة',
      outLabel: 'النتيجة',
      stages: [
        { name: 'فلتر الرواسب', line: 'يحجز الرمل والصدأ والشوائب.' },
        { name: 'كربون حبيبي', line: 'يزيل الكلور والطعم والرائحة.' },
        { name: 'كربون مضغوط', line: 'يلتقط المواد العضوية الدقيقة.' },
        { name: 'غشاء التناضح العكسي RO', line: 'يزيل الأملاح الذائبة والمعادن الثقيلة.' },
        { name: 'كربون نهائي', line: 'يمنح المياه طعماً منعشاً.' },
      ],
      out: { name: 'ماء نقي من الحنفية', line: 'حنفية مستقلة على المغسلة للشرب والطبخ.' },
      stillAlt: 'نظام تنقية بخمس خراطيش شفافة متصلة بأنابيب وحنفية',
    },
    services: {
      h2: 'خدماتنا.',
      muted: 'الفحص مجاني، والسعر بعده.',
      items: [
        { icon: 'install', name: 'تركيب', line: 'النظام تحت المغسلة وحنفية عليها، ووصلة للبرّاد إن أردت.', fact: '2 إلى 3 ساعات' },
        { icon: 'maintain', name: 'صيانة', line: 'زيارة لفحص النظام وتنظيفه واختبار أدائه.', fact: 'مرة في السنة' },
        { icon: 'filters', name: 'فلاتر مياه', line: 'فلاتر أصلية فقط: الكربون كل 6 إلى 12 شهراً، وغشاء RO كل سنتين إلى ثلاث.', fact: 'أصلية فقط' },
      ],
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
        { q: 'كيف يعمل فلتر RO؟', a: 'يمرّ الماء بخمس مراحل: فلتر للرواسب، ثم كربون حبيبي يزيل الكلور، ثم كربون مضغوط، ثم غشاء التناضح العكسي، ثم كربون نهائي للطعم.' },
        { q: 'كم مرة أبدّل الفلاتر؟', a: 'فلاتر الكربون كل 6 إلى 12 شهراً، وغشاء RO كل سنتين إلى ثلاث مع الاستعمال العادي.' },
        { q: 'كم يهدر النظام من الماء؟', a: 'ينتج لتراً من الماء النقي لكل 3 لترات تمرّ فيه. الباقي يخرج إلى المجرور مع الأملاح.' },
        { q: 'ما الضمان؟', a: 'سنتان على الجهاز وكل القطع. وإن لم تكن راضياً خلال 30 يوماً نعيد لك المبلغ كاملاً.' },
        { q: 'كم السعر؟', a: 'يختلف حسب البيت وضغط المياه. نعطيك السعر بعد الفحص المجاني، قبل أي تركيب.' },
      ],
    },
    close: {
      h2: 'اطلب فلترك اليوم',
      line: 'نعمل من الاثنين إلى السبت، 8 صباحاً حتى 7 مساءً',
      phoneLabel: 'اتصل بنا',
    },
    footer: {
      lede: 'تركيب وصيانة فلاتر مياه RO للبيوت في شمال لبنان.',
      colServices: 'الخدمات',
      colPage: 'الصفحة',
      colContact: 'تواصل',
      links: { install: 'التركيب', maintain: 'الصيانة' },
      credits: 'الصور من ويكيميديا كومنز',
    },
    bar: 'إجراءات سريعة',
    motion: { pause: 'إيقاف الحركة', play: 'تشغيل الحركة' },
  },

  en: {
    name: 'Naqaa Water',
    skip: 'Skip to content',
    navLabel: 'Main',
    menu: 'Menu',
    nav: { how: 'How it works', services: 'Services', area: 'Areas', faq: 'Questions' },
    otherLang: { label: 'العربية', href: '/', hreflang: 'ar' },
    action: 'Order now on WhatsApp',
    waHref: waText('Hello, I would like to know more about RO water filters'),
    hero: {
      notice: 'Open Monday to Saturday, 8 am to 7 pm',
      h1: 'Cleaner Water. Healthier Life.',
      h1Sub: 'RO water filters for homes in North Lebanon',
      lead: 'We fit a five-stage filter under your kitchen sink in 2 to 3 hours, after a free test of your water. Two-year warranty on the unit and parts.',
      secondary: 'See how it works',
      stillAlt: 'A glass of clear water',
    },
    clarity: {
      h2: 'From cloudy water to clear',
      before: { label: 'Before the filter', title: 'What tap water can carry', line: 'Rust from the pipes, limescale, chlorine, sand and dissolved salts you cannot see.' },
      after: { label: 'After the filter', title: 'Clear water to drink and cook with', line: 'Five stages under the sink hold all of it back before it reaches your glass.' },
      listLabel: 'What the filter holds back',
      contaminants: ['Rust', 'Limescale', 'Chlorine', 'Sand', 'Salts'],
    },
    ro: {
      h2: 'The five-stage filter',
      muted: 'Stage by stage, under the kitchen sink.',
      stageWord: 'Stage',
      outLabel: 'The result',
      stages: [
        { name: 'Sediment filter', line: 'Holds back sand, rust and grit.' },
        { name: 'Granular carbon', line: 'Removes chlorine, taste and odour.' },
        { name: 'Carbon block', line: 'Catches fine organic matter.' },
        { name: 'Reverse osmosis membrane', line: 'Removes dissolved salts and heavy metals.' },
        { name: 'Final carbon', line: 'Gives the water a fresh taste.' },
      ],
      out: { name: 'Pure water from the tap', line: 'Its own tap on the sink, for drinking and cooking.' },
      stillAlt: 'A filter system of five clear cartridges joined by pipes to a tap',
    },
    services: {
      h2: 'Our services.',
      muted: 'The test is free; the price comes after it.',
      items: [
        { icon: 'install', name: 'Installation', line: 'The system under the sink, a tap on it, and a line to your fridge if you want one.', fact: '2 to 3 hours' },
        { icon: 'maintain', name: 'Maintenance', line: 'A visit to check, clean and test the system.', fact: 'Once a year' },
        { icon: 'filters', name: 'Water filters', line: 'Original filters only: carbon every 6 to 12 months, the RO membrane every 2 to 3 years.', fact: 'Original only' },
      ],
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
        { q: 'How does an RO filter work?', a: 'Water passes five stages: a sediment filter, granular carbon that removes chlorine, a carbon block, the reverse osmosis membrane, then a final carbon for taste.' },
        { q: 'How often do filters need changing?', a: 'Carbon filters every 6 to 12 months; the RO membrane every 2 to 3 years with normal use.' },
        { q: 'How much water does it waste?', a: 'It makes 1 litre of pure water for every 3 litres that pass through. The rest drains away with the salts.' },
        { q: 'What is the warranty?', a: 'Two years on the unit and all parts. If you are not happy within 30 days, we refund the full amount.' },
        { q: 'How much does it cost?', a: 'It depends on the home and the water pressure. You get the price after the free test, before anything is fitted.' },
      ],
    },
    close: {
      h2: 'Order your filter today',
      line: 'Open Monday to Saturday, 8 am to 7 pm',
      phoneLabel: 'Call us',
    },
    footer: {
      lede: 'RO water filter installation and service for homes in North Lebanon.',
      colServices: 'Services',
      colPage: 'This page',
      colContact: 'Contact',
      links: { install: 'Installation', maintain: 'Maintenance' },
      credits: 'Photographs via Wikimedia Commons',
    },
    bar: 'Quick actions',
    motion: { pause: 'Pause animation', play: 'Play animation' },
  },
}
