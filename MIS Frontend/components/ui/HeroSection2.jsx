import React from 'react'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import styles from './hero-section-2.module.css'

const InfoIcon = ({ type }) => {
  const icons = {
    website: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" x2="22" y1="12" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    phone: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    address: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  }

  return <div className={styles.iconWrap}>{icons[type]}</div>
}

const HeroSection2 = React.forwardRef(function HeroSection2(
  {
    className = '',
    logo,
    slogan,
    title,
    subtitle,
    callToAction,
    backgroundImage,
    contactInfo,
  },
  ref,
) {
  const reduce = useReducedMotion()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.12,
        delayChildren: reduce ? 0 : 0.15,
      },
    },
  }

  const itemVariants = {
    hidden: reduce ? { opacity: 1, y: 0 } : { y: 18, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: reduce ? 0 : 0.45,
        ease: 'easeOut',
      },
    },
  }

  const ctaIsInternal = callToAction?.href && callToAction.href.startsWith('/')

  return (
    <motion.section
      ref={ref}
      className={`${styles.root}${className ? ` ${className}` : ''}`}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className={styles.left}>
        {(logo || slogan) && (
          <motion.header className={styles.header} variants={itemVariants}>
            {logo && (
              <div className={styles.logoRow}>
                {logo.url ? (
                  <img src={logo.url} alt={logo.alt || ''} className={styles.logoImg} />
                ) : null}
                <div>
                  {logo.text ? <p className={styles.logoText}>{logo.text}</p> : null}
                  {slogan ? <p className={styles.slogan}>{slogan}</p> : null}
                </div>
              </div>
            )}
          </motion.header>
        )}

        <motion.div className={styles.main} variants={containerVariants}>
          <motion.h1 className={styles.title} variants={itemVariants}>
            {title}
          </motion.h1>
          <motion.p className={styles.subtitle} variants={itemVariants}>
            {subtitle}
          </motion.p>
          <motion.div variants={itemVariants}>
            {ctaIsInternal ? (
              <Link href={callToAction.href}>
                <a className={styles.cta}>{callToAction.text}</a>
              </Link>
            ) : (
              <a href={callToAction?.href || '#'} className={styles.cta}>
                {callToAction?.text}
              </a>
            )}
          </motion.div>
        </motion.div>

        {contactInfo && (contactInfo.phone || contactInfo.address || contactInfo.website) && (
          <motion.footer className={styles.footer} variants={itemVariants}>
            <div className={`${styles.contactGrid}${!contactInfo.website ? ` ${styles.contactGridTwo}` : ''}`}>
              {contactInfo.website ? (
                <div className={styles.contactItem}>
                  <InfoIcon type="website" />
                  <span>{contactInfo.website}</span>
                </div>
              ) : null}
              {contactInfo.phone ? (
                <div className={styles.contactItem}>
                  <InfoIcon type="phone" />
                  <span>{contactInfo.phone}</span>
                </div>
              ) : null}
              {contactInfo.address ? (
                <div className={styles.contactItem}>
                  <InfoIcon type="address" />
                  <span>{contactInfo.address}</span>
                </div>
              ) : null}
            </div>
          </motion.footer>
        )}
      </div>

      <motion.div
        className={styles.media}
        style={{ backgroundImage: `url(${backgroundImage})` }}
        role="img"
        aria-label="Technology infrastructure"
        initial={
          reduce
            ? { clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0% 100%)' }
            : { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' }
        }
        animate={{ clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0% 100%)' }}
        transition={{ duration: reduce ? 0 : 1.2, ease: 'circOut' }}
      />
    </motion.section>
  )
})

HeroSection2.displayName = 'HeroSection2'

export { HeroSection2 }
export default HeroSection2
