import { renderToStaticMarkup } from 'react-dom/server'
import App, { ActionBar } from './App'
import type { Lang } from './content'

// Build-time render: the finished page goes straight into the HTML, so it reads and ranks without
// JavaScript, and the design kit's scripts find the whole page on load.
export function render(lang: Lang) {
  return {
    page: renderToStaticMarkup(<App lang={lang} />),
    bar: renderToStaticMarkup(<ActionBar lang={lang} />),
  }
}
