import { renderToStaticMarkup } from 'react-dom/server'
import App, { WhatsAppFloat, MotionToggle } from './App'
import { copy, type Lang } from './content'

// Build-time render: the finished page goes straight into the HTML, so it reads and ranks without
// JavaScript, and the design kit's scripts find the whole page on load.
export function render(lang: Lang) {
  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: copy[lang].faq.items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return {
    page: renderToStaticMarkup(<App lang={lang} />),
    bar: renderToStaticMarkup(<WhatsAppFloat lang={lang} />) + renderToStaticMarkup(<MotionToggle lang={lang} />),
    faq: JSON.stringify(faq),
  }
}
