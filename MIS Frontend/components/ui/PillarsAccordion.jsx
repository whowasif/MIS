import React, { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import styles from './pillars-accordion.module.css'

const AUTO_MS = 3800

const PillarsAccordion = ({
  heading = 'Our Service Pillars',
  sub = 'Three specialized divisions — each a full-spectrum capability center.',
  pillars = [],
}) => {
  const [openId, setOpenId] = useState(pillars[0]?.id || null)
  const [paused, setPaused] = useState(false)
  const wasOpenRef = useRef(false)
  const openIdRef = useRef(openId)

  useEffect(() => {
    openIdRef.current = openId
  }, [openId])

  const open = (id) => setOpenId(id)

  useEffect(() => {
    if (!pillars.length || paused) return undefined

    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return undefined

    const tick = () => {
      const ids = pillars.map((p) => p.id)
      const current = openIdRef.current
      const idx = Math.max(0, ids.indexOf(current))
      const next = ids[(idx + 1) % ids.length]
      setOpenId(next)
    }

    const id = window.setInterval(tick, AUTO_MS)
    return () => window.clearInterval(id)
  }, [pillars, paused])

  return (
    <section className={styles.root} aria-labelledby="cit-pillars-heading">
      <div className={styles.head}>
        <h2 className={styles.heading} id="cit-pillars-heading">{heading}</h2>
        {sub ? <p className={styles.sub}>{sub}</p> : null}
      </div>

      <ul
        className={styles.list}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setPaused(false)
          }
        }}
      >
        {pillars.map((pillar, index) => {
          const isOpen = openId === pillar.id
          const textId = `cit-pillar-text-${pillar.id}`
          return (
            <li
              key={pillar.id}
              className={`${styles.panel}${isOpen ? ` ${styles.panelOpen}` : ''}`}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') open(pillar.id)
              }}
              onFocus={() => open(pillar.id)}
              onPointerDown={() => {
                wasOpenRef.current = openId === pillar.id
              }}
            >
              <img
                className={styles.img}
                src={pillar.image}
                alt={pillar.imageAlt || ''}
                width={1000}
                height={800}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
              <Link href={pillar.href}>
                <a
                  className={styles.link}
                  aria-describedby={textId}
                  onClick={(event) => {
                    if (event.detail !== 0 && !wasOpenRef.current) {
                      event.preventDefault()
                    }
                    open(pillar.id)
                  }}
                >
                  <span className={styles.num} aria-hidden="true">
                    {pillar.num || String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.title}>{pillar.title}</span>
                </a>
              </Link>
              <div className={styles.body} id={textId}>
                <p className={styles.text}>{pillar.description}</p>
                {pillar.tags?.length ? (
                  <div className={styles.tags}>
                    {pillar.tags.map((tag) => (
                      <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                  </div>
                ) : null}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export { PillarsAccordion }
export default PillarsAccordion
