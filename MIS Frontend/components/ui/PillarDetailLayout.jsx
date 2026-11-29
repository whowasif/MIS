import React, { useEffect, useMemo, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Navigation from '../navigation'
import Footer from '../footer'
import styles from './pillar-detail.module.css'

const PillarDetailLayout = ({
  title,
  documentTitle,
  metaDescription,
  eyebrow = 'Core IT Solutions',
  breadcrumbLabel,
  subtitle,
  heroImage,
  heroImageAlt = '',
  primaryCta,
  secondaryCta,
  chapters = [],
  children,
}) => {
  const headTitle = documentTitle || breadcrumbLabel || (typeof title === 'string' ? title : 'Core IT Solutions')
  const chapterMeta = useMemo(
    () => chapters.map((c, i) => ({
      id: c.id,
      label: c.label,
      num: c.num || String(i + 1).padStart(2, '0'),
    })),
    [chapters],
  )

  const [activeId, setActiveId] = useState(chapterMeta[0]?.id || null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (!chapterMeta.length) return undefined

    const nodes = chapterMeta
      .map((c) => document.getElementById(c.id))
      .filter(Boolean)

    if (!nodes.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.25, 0.5] },
    )

    nodes.forEach((n) => observer.observe(n))

    const onScroll = () => {
      const dossier = document.getElementById('pillar-dossier')
      if (!dossier) return
      const rect = dossier.getBoundingClientRect()
      const total = dossier.offsetHeight - window.innerHeight
      const passed = Math.min(Math.max(-rect.top, 0), Math.max(total, 1))
      setProgress(Math.round((passed / Math.max(total, 1)) * 100))
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [chapterMeta])

  const scrollToChapter = (event, id) => {
    event.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setActiveId(id)
  }

  return (
    <div className={styles.root}>
      <Head>
        <title>{headTitle} - MIS Solution</title>
        <meta property="og:title" content={`${headTitle} - MIS Solution`} />
        {metaDescription ? <meta name="description" content={metaDescription} /> : null}
      </Head>

      <Navigation />

      <section className={`${styles.hero} hero-section`}>
        <div className={styles.heroMedia}>
          <img src={heroImage} alt={heroImageAlt} />
          <div className={styles.heroOverlay} />
        </div>
        <div className={styles.heroInner}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/"><a>Home</a></Link>
            <span className={styles.breadcrumbSep}>/</span>
            <Link href="/core-it-solutions"><a>Core IT Solutions</a></Link>
            <span className={styles.breadcrumbSep}>/</span>
            <span className={styles.breadcrumbCurrent}>{breadcrumbLabel || title}</span>
          </nav>
          {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
          <h1 className={styles.heroTitle}>{title}</h1>
          {subtitle ? <p className={styles.heroSub}>{subtitle}</p> : null}
          {(primaryCta || secondaryCta) && (
            <div className={styles.heroCtas}>
              {primaryCta ? (
                <Link href={primaryCta.href}>
                  <a className={styles.btnPrimary}>{primaryCta.label}</a>
                </Link>
              ) : null}
              {secondaryCta ? (
                <Link href={secondaryCta.href}>
                  <a className={styles.btnSecondary}>{secondaryCta.label}</a>
                </Link>
              ) : null}
            </div>
          )}
        </div>
      </section>

      <div className={styles.dossier} id="pillar-dossier">
        <aside className={styles.railWrap} aria-label="Chapter navigation">
          <nav className={styles.rail}>
            {chapterMeta.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className={`${styles.railLink}${activeId === c.id ? ` ${styles.railLinkActive}` : ''}`}
                aria-current={activeId === c.id ? 'location' : undefined}
                onClick={(e) => scrollToChapter(e, c.id)}
              >
                <span className={styles.railNum}>{c.num}</span>
                <span>{c.label}</span>
              </a>
            ))}
          </nav>
          <div className={styles.progress} aria-hidden="true">
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
        </aside>

        <div className={styles.chapters}>
          {chapters.map((chapter) => (
            <section
              key={chapter.id}
              id={chapter.id}
              className={styles.chapter}
              aria-labelledby={`${chapter.id}-title`}
            >
              <header className={styles.chapterHead}>
                <p className={styles.chapterKicker}>
                  {chapter.num || chapterMeta.find((c) => c.id === chapter.id)?.num} · {chapter.label}
                </p>
                <h2 className={styles.chapterTitle} id={`${chapter.id}-title`}>
                  {chapter.title}
                </h2>
                {chapter.lead ? <p className={styles.chapterLead}>{chapter.lead}</p> : null}
              </header>
              {chapter.content}
            </section>
          ))}
          {children}
        </div>
      </div>

      <Footer />
    </div>
  )
}

export { PillarDetailLayout, styles as pillarDetailStyles }
export default PillarDetailLayout
