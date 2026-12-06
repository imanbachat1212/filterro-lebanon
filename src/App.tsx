import { copy, TEL_HREF, type Lang } from './content'

/*
  type: service (a trade people hire: RO filter installation in North Lebanon)
  deal: hero split, nav nav-split, close close-type, footer footer-dark, rhythm surface-pairs,
        buttons block, mark: the client's logo, grounds none (kind other)
  palette: the client's own blue (start.mjs brand), type: plex + IBM Plex Sans Arabic for the Arabic page
  moments: word-highlight in #promise
*/

// Photographs: live-search stand-ins from Wikimedia Commons (see the credits list).
const WIDTHS: Record<string, number[]> = {
  f186069142: [500, 960, 1280],
  f134525781: [500, 960, 1280],
  f196043605: [500, 960, 1280],
  f197019690: [500, 960],
  f43332401: [500, 960],
  f39575301: [500, 960, 1280],
  f92870257: [500, 960, 1280],
}

function photo(id: string) {
  const w = WIDTHS[id]
  const file = (n: number) => (n === 1280 ? `/assets/img/photo-${id}.jpg` : `/assets/img/photo-${id}-${n}.jpg`)
  const largest = w[w.length - 1]
  return {
    src: file(largest),
    srcSet: w.map((n) => `${file(n)} ${n}w`).join(', '),
  }
}

function Img({ id, alt, sizes, pos, eager, subject }: { id: string; alt: string; sizes: string; pos?: string; eager?: boolean; subject: string }) {
  const p = photo(id)
  return (
    <img
      className="frame__img"
      src={p.src}
      srcSet={p.srcSet}
      sizes={sizes}
      alt={alt}
      style={pos ? ({ '--ly-pos': pos, objectPosition: pos } as React.CSSProperties) : undefined}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      data-source="stand-in"
      data-subject={subject}
    />
  )
}

// The client's logo (nav: cut out on the light ground; footer: on its white disc over the dark ground)
function Logo({ lang, size = 56 }: { lang: Lang; size?: number }) {
  return (
    <img className="brand-logo" src="/assets/brand/logo-160.png" srcSet="/assets/brand/logo-160.png 160w, /assets/brand/logo-320.png 320w"
      sizes={`${size}px`} width="160" height="160" alt={lang === 'ar' ? 'نقاء للمياه' : 'Naqaa Water'} />
  )
}

function WaIcon() {
  return <img className="wa-ic" src="/assets/icons/whatsapp.svg" alt="" width="20" height="20" />
}

// The phone's action bar: system.js looks for body > nav.actionbar, so it is rendered beside the app,
// never inside it (main.tsx in dev, scripts/prerender.mjs in the build).
export function ActionBar({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <nav className="actionbar" aria-label={c.bar}>
      <a className="btn btn--primary" href={c.waHref} target="_blank" rel="noopener"><WaIcon />{c.action}</a>
    </nav>
  )
}

export default function App({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const wa = { href: c.waHref, target: '_blank', rel: 'noopener' }

  return (
    <>
      <header className="nav nav--split">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">{c.skip}</a>
          <a className="nav__logo" href="#top"><Logo lang={lang} /></a>
          <nav className="nav__links" aria-label={c.navLabel}>
            <div className="nav__item"><a className="nav__link" href="#services">{c.nav.services}</a></div>
            <div className="nav__item"><a className="nav__link" href="#steps">{c.nav.steps}</a></div>
            <div className="nav__item"><a className="nav__link" href="#area">{c.nav.area}</a></div>
            <div className="nav__item"><a className="nav__link" href="#faq">{c.nav.faq}</a></div>
          </nav>
          <div className="nav__actions">
            <a className="nav__link" href={c.otherLang.href} hrefLang={c.otherLang.hreflang} lang={c.otherLang.hreflang}>{c.otherLang.label}</a>
            <a className="btn btn--primary" {...wa}>{c.action}</a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label={c.menu}>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--split" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <p className="hero__kicker"><span className="dot" aria-hidden="true"></span>{c.hero.notice}</p>
              <h1 id="hero-h">{c.hero.h1}</h1>
              <p className="hero__lead">{c.hero.lead}</p>
              <div className="btn-row">
                <a className="btn btn--primary" {...wa}><WaIcon />{c.action}</a>
                <a className="btn btn--secondary" href="#services">{c.hero.secondary}</a>
              </div>
            </div>
            <div className="hero__media span-6 start-7">
              <Img id="f186069142" alt={c.hero.alt} sizes="(max-width: 1023px) 100vw, 1100px" pos="68% 50%" eager subject="a glass filled at a filter tap" />
              <div className="ly-float">
                <div className="ly-float__row"><span>{c.hero.floatLabel}</span><span>{c.hero.floatValue}</span></div>
                <div className="ly-float__title">{c.hero.floatTitle}</div>
              </div>
            </div>
          </div></div>
        </section>

        <section className="section ground-surface" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="services-h">{c.services.h2} <span className="muted">{c.services.muted}</span></h2>
            </div>
            <div className="grid grid--top fill">
              <div className="span-5">
                <ul className="rows">
                  {c.services.rows.map((r) => (
                    <li key={r.name}><span className="rows__name">{r.name}</span><p>{r.line}</p><span className="rows__value">{r.value}</span></li>
                  ))}
                </ul>
              </div>
              <div className="frame frame--photo frame--fill span-6 start-7">
                <Img id="f134525781" alt={c.services.alt} sizes="(max-width: 1023px) 100vw, 960px" pos="50% 55%" subject="an RO unit under a kitchen sink" />
              </div>
            </div>
          </div>
        </section>

        <section className="section statement" id="promise" data-moment="word-highlight" aria-label={c.promise.label}>
          <div className="wrap">
            <p className="t-label">{c.promise.label}</p>
            <p className="mo-wh__text">{c.promise.before}<strong>{c.promise.strong}</strong>{c.promise.after}</p>
          </div>
        </section>

        <section className="section" id="steps" aria-labelledby="steps-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="steps-h">{c.steps.h2} <span className="muted">{c.steps.muted}</span></h2>
            </div>
            <div className="grid">
              {c.steps.items.map((s, i) => (
                <article className="card card--row span-4" key={s.title}>
                  <span className="step-num">{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.line}</p>
                  <div className="panel"><Img id={s.img} alt={s.alt} sizes="(max-width: 1023px) 100vw, 33vw" pos={s.pos} subject={s.alt} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="area" aria-labelledby="area-h">
          <div className="wrap">
            <div className="grid grid--top fill">
              <div className="span-5 stack-6">
                <h2 id="area-h">{c.area.h2}</h2>
                <p className="t-lead">{c.area.line} {c.area.limit}</p>
                <ul className="towns">
                  {c.area.towns.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="area-hours">
                  <p className="t-label">{c.area.hoursTitle}</p>
                  <dl className="hours"><dt>{c.area.days}</dt><dd>{c.area.hours}</dd></dl>
                </div>
              </div>
              <div className="frame frame--photo span-6 start-7">
                <Img id="f92870257" alt={c.area.alt} sizes="(max-width: 1023px) 100vw, 640px" pos="40% 60%" subject="Tripoli, Lebanon" />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="faq" aria-labelledby="faq-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-4">
                <h2 id="faq-h">{c.faq.h2}</h2>
                <p className="muted">{c.faq.line}</p>
                <div className="frame frame--photo">
                  <Img id="f39575301" alt={c.faq.alt} sizes="(max-width: 1023px) 100vw, 520px" pos="50% 50%" subject="a used water filter cartridge" />
                </div>
              </div>
              <div className="faq span-6 start-7">
                {c.faq.items.map((f) => (
                  <div className="faq__item" key={f.q}><h3>{f.q}</h3><p>{f.a}</p></div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">{c.close.h2}</h2>
              <p className="t-small muted">{c.close.line}</p>
            </div>
            <a className="btn btn--primary btn--xl" {...wa}><WaIcon />{c.action}</a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo footer__name footer__logo" href="#top"><Logo lang={lang} size={96} /></a>
                <p className="footer__lede">{c.footer.lede}</p>
              </div>
              <div className="span-2 footer__col"><h3>{c.footer.colServices}</h3><ul>
                <li><a href="#services">{c.footer.links.test}</a></li>
                <li><a href="#steps">{c.footer.links.install}</a></li>
              </ul></div>
              <div className="span-2 footer__col"><h3>{c.footer.colPage}</h3><ul>
                <li><a href="#area">{c.nav.area}</a></li>
                <li><a href="#faq">{c.nav.faq}</a></li>
              </ul></div>
              <div className="span-2 footer__col"><h3>{c.footer.colContact}</h3><ul>
                <li><a href={TEL_HREF} dir="ltr">{c.footer.phone}</a></li>
                <li><a href={c.otherLang.href} hrefLang={c.otherLang.hreflang} lang={c.otherLang.hreflang}>{c.otherLang.label}</a></li>
              </ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 {c.footer.rights}</span>
              <div className="socials"></div>
              <a className="credits" href="/credits.html">{c.footer.credits}</a>
            </div>
          </div>
        </div>
      </footer>

    </>
  )
}
