import { copy, TEL_HREF, PHONE, type Lang } from './content'

/*
  type: service (RO water filter installation in North Lebanon), with the client's 3D brief on top:
  a glass of water (hero, then cloudy to clear), the five-stage filter (scroll-driven), 3D icons on
  the service cards, a splashing drop in the closing call to action. All 3D is in src/three and
  loads on its own; every word here is real HTML, rendered at build time.
  palette: the client's (navy #0B2F6B, blue #1668C7, sky #3BAEF0, ice #EAF5FC), type: Cairo + Montserrat
*/

// Photographs: live-search stand-ins from Wikimedia Commons (see the credits list).
const WIDTHS: Record<string, number[]> = {
  f197019690: [500, 960],
  f43332401: [500, 960],
  f196043605: [500, 960, 1280],
  f39575301: [500, 960, 1280],
  f92870257: [500, 960, 1280],
}
// each file's size (the largest), so the browser reserves the right box before it loads
const SIZE: Record<string, [number, number]> = {
  f197019690: [960, 1438], f43332401: [960, 1707], f196043605: [1280, 1917], f39575301: [1280, 960], f92870257: [1280, 719],
}

function photo(id: string) {
  const w = WIDTHS[id]
  const file = (n: number) => (n === 1280 ? `/assets/img/photo-${id}.jpg` : `/assets/img/photo-${id}-${n}.jpg`)
  return { src: file(w[w.length - 1]), srcSet: w.map((n) => `${file(n)} ${n}w`).join(', ') }
}

function Img({ id, alt, sizes, pos }: { id: string; alt: string; sizes: string; pos?: string }) {
  const p = photo(id)
  return (
    <img className="frame__img" src={p.src} srcSet={p.srcSet} sizes={sizes} alt={alt} width={SIZE[id][0]} height={SIZE[id][1]}
      style={pos ? ({ '--ly-pos': pos, objectPosition: pos } as React.CSSProperties) : undefined}
      loading="lazy" decoding="async" data-source="stand-in" />
  )
}

// A 3D scene's place in the page: src/three/client.ts mounts the canvas into .scene__gl when it
// nears the screen; until then (and with no WebGL, or reduced motion) the still image shows.
function Scene({ name, still, alt = '', className = '', size }: { name: string; still?: string; alt?: string; className?: string; size?: [number, number] }) {
  return (
    <div className={`scene scene--${name} ${className}`} data-scene={name}>
      <div className="scene__gl"></div>
      {still && <img className="scene__still" src={still} alt={alt} width={size?.[0]} height={size?.[1]} loading="lazy" decoding="async" />}
    </div>
  )
}

function Logo({ lang, size = 56 }: { lang: Lang; size?: number }) {
  return (
    <img className="brand-logo" src="/assets/brand/logo-112.webp" srcSet="/assets/brand/logo-112.webp 112w, /assets/brand/logo-224.webp 224w"
      sizes={`${size}px`} width="112" height="112" alt={copy[lang].name} />
  )
}

function WaIcon() {
  return <img className="wa-ic" src="/assets/icons/whatsapp.svg" alt="" width="20" height="20" />
}

// Pauses and restarts all 3D motion (the scenes move for longer than 5 seconds). Hidden until a scene
// runs; src/three/client.ts wires it and remembers the choice.
export function MotionToggle({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <button className="motion-toggle" type="button" aria-pressed="false" aria-label={c.motion.pause}
      data-pause={c.motion.pause} data-play={c.motion.play} hidden>
      <svg className="motion-toggle__pause" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 2h3v10H3zM8 2h3v10H8z" fill="currentColor" /></svg>
      <svg className="motion-toggle__play" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
    </button>
  )
}

// The phone's action bar: system.js looks for body > nav.actionbar, so it is rendered beside the app.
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
            <div className="nav__item"><a className="nav__link" href="#how">{c.nav.how}</a></div>
            <div className="nav__item"><a className="nav__link" href="#services">{c.nav.services}</a></div>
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
        {/* one glass for two sections: the stage sticks while the hero and cloudy-to-clear scroll over it */}
        <div className="glass-track">
          <div className="glass-stage" aria-hidden="true">
            <Scene name="glass" />
            <div className="glass-anchor"><img className="scene__still" src="/assets/3d/glass.webp" srcSet="/assets/3d/glass-480.webp 480w, /assets/3d/glass.webp 900w"
              sizes="(max-width: 899px) min(74vw, 40svh), min(40vw, 70svh)" alt="" width="900" height="900" fetchPriority="high" decoding="async" /></div>
          </div>

          <section className="hero hero--3d" data-enter aria-labelledby="hero-h">
            <div className="wrap"><div className="grid hero__grid">
              <div className="hero__text span-6">
                <p className="hero__kicker"><span className="dot" aria-hidden="true"></span>{c.hero.notice}</p>
                <h1 id="hero-h">{c.hero.h1}<span className="h1-sub">{c.hero.h1Sub}</span></h1>
                <p className="hero__lead">{c.hero.lead}</p>
                <div className="btn-row">
                  <a className="btn btn--primary" {...wa}><WaIcon />{c.action}</a>
                  <a className="btn btn--secondary" href="#how">{c.hero.secondary}</a>
                </div>
              </div>
            </div></div>
          </section>

          <section className="section clarity" id="clarity" aria-labelledby="clarity-h">
            <div className="clarity__sticky">
              <div className="wrap clarity__wrap">
                <div className="clarity__text">
                  <h2 id="clarity-h">{c.clarity.h2}</h2>
                  <div className="clarity__states">
                    <div className="clarity__state clarity__state--before">
                      <p className="t-label">{c.clarity.before.label}</p>
                      <h3>{c.clarity.before.title}</h3>
                      <p>{c.clarity.before.line}</p>
                    </div>
                    <div className="clarity__state clarity__state--after">
                      <p className="t-label">{c.clarity.after.label}</p>
                      <h3>{c.clarity.after.title}</h3>
                      <p>{c.clarity.after.line}</p>
                    </div>
                  </div>
                </div>
              </div>
              <ul className="contaminants" aria-label={c.clarity.listLabel}>
                {c.clarity.contaminants.map((t, i) => <li key={t} style={{ '--i': i } as React.CSSProperties}>{t}</li>)}
              </ul>
            </div>
          </section>
        </div>

        <section className="section ro ground-inverse" id="how" aria-labelledby="ro-h">
          <div className="ro__sticky">
            <Scene name="ro" still="/assets/3d/ro.webp" alt={c.ro.stillAlt} size={[1600, 700]} />
            <div className="wrap ro__panel">
              <div className="ro__head">
                <h2 id="ro-h">{c.ro.h2}</h2>
                <p className="muted">{c.ro.muted}</p>
              </div>
              <ol className="ro__stages">
                {c.ro.stages.map((s, i) => (
                  <li className="ro__stage" data-i={i + 1} key={s.name}>
                    <span className="ro__num">{c.ro.stageWord} {i + 1}</span>
                    <h3>{s.name}</h3>
                    <p>{s.line}</p>
                  </li>
                ))}
                <li className="ro__stage ro__stage--out" data-i="6">
                  <span className="ro__num">{c.ro.outLabel}</span>
                  <h3>{c.ro.out.name}</h3>
                  <p>{c.ro.out.line}</p>
                </li>
              </ol>
              <div className="ro__dots" aria-hidden="true">{[1, 2, 3, 4, 5].map((n) => <span key={n} data-n={n}></span>)}</div>
            </div>
          </div>
        </section>

        <section className="section" id="services" aria-labelledby="services-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="services-h">{c.services.h2} <span className="muted">{c.services.muted}</span></h2>
            </div>
            <div className="grid svc-grid">
              <Scene name="services" className="scene--overlay" />
              {c.services.items.map((s) => (
                <article className="card svc-card span-4" data-tilt key={s.icon}>
                  <div className="svc-icon" data-icon={s.icon}>
                    <img className="scene__still" src={`/assets/3d/icon-${s.icon}.webp`} alt="" width="320" height="320" loading="lazy" decoding="async" />
                  </div>
                  <h3>{s.name}</h3>
                  <p>{s.line}</p>
                  <p className="svc-fact">{s.fact}</p>
                </article>
              ))}
            </div>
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
                  <div className="panel"><Img id={s.img} alt={s.alt} sizes="(max-width: 1023px) 100vw, 33vw" pos={s.pos} /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="area" aria-labelledby="area-h">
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
                <Img id="f92870257" alt={c.area.alt} sizes="(max-width: 1023px) 100vw, 640px" pos="40% 60%" />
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
                  <Img id="f39575301" alt={c.faq.alt} sizes="(max-width: 1023px) 100vw, 520px" pos="50% 50%" />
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
          <div className="closing__cta cta3d">
            <h2 id="close-h">{c.close.h2}</h2>
            <p className="t-small muted">{c.close.line}</p>
            <div className="cta-splash">
              <Scene name="drop" />
              <a className="cta-phone" href={TEL_HREF} dir="ltr" translate="no" aria-label={`${c.close.phoneLabel}: ${PHONE}`}>{PHONE}</a>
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
                <li><a href="#services">{c.footer.links.install}</a></li>
                <li><a href="#services">{c.footer.links.maintain}</a></li>
              </ul></div>
              <div className="span-2 footer__col"><h3>{c.footer.colPage}</h3><ul>
                <li><a href="#how">{c.nav.how}</a></li>
                <li><a href="#area">{c.nav.area}</a></li>
                <li><a href="#faq">{c.nav.faq}</a></li>
              </ul></div>
              <div className="span-2 footer__col"><h3>{c.footer.colContact}</h3><ul>
                <li><a href={TEL_HREF} dir="ltr" translate="no">{PHONE}</a></li>
                <li><a href={c.otherLang.href} hrefLang={c.otherLang.hreflang} lang={c.otherLang.hreflang}>{c.otherLang.label}</a></li>
              </ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 <span translate="no">{c.name}</span></span>
              <div className="socials"></div>
              <a className="credits" href="/credits.html">{c.footer.credits}</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
