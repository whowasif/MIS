import React from 'react'
import Link from 'next/link'
import { PillarDetailLayout, pillarDetailStyles as s } from '../components/ui/PillarDetailLayout'

const fallbackServices = [
  { id: 'digital-1', name: 'Website Design & Development', slug: 'website-design-development', description: 'Modern business websites with responsive UI, SEO-friendly structure, and conversion-focused design.' },
  { id: 'digital-2', name: 'Web Domain & Hosting', slug: 'web-domain-hosting', description: 'Domain setup, DNS, secure hosting, SSL, and performance optimization for reliable uptime.' },
  { id: 'digital-3', name: 'Domain Registration', slug: 'domain-registration', description: 'Secure your brand with local and international domain registration and renewal support.' },
  { id: 'digital-4', name: 'Digital Marketing', slug: 'digital-marketing', description: 'SEO, social campaigns, and paid ads to increase leads, visibility, and online revenue.' },
  { id: 'digital-5', name: 'Mobile App Development', slug: 'mobile-app-development', description: 'Custom mobile app solutions for Android and iOS integrated with your existing systems.' },
  { id: 'digital-6', name: 'AI Development & Integration', slug: 'ai-development-integration', description: 'Custom AI/ML solutions including chatbots, predictive analytics, NLP, computer vision, and intelligent automation for your business.' },
]

/* Unique Unsplash assets for this page only (not shared with enterprise / maintenance). */
const IMG = {
  hero: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1800&q=80',
  storyA: 'https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=1400&q=80',
  storyB: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=1400&q=80',
  methodIntro: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80',
  step1: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?auto=format&fit=crop&w=900&q=80',
  step2: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=900&q=80',
  step3: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
  step4: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=900&q=80',
}

const DigitalServices = ({ services = [] }) => {
  const digitalServices = Array.isArray(services) && services.length > 0 ? services : fallbackServices

  const chapters = [
    {
      id: 'story',
      num: '01',
      label: 'Story',
      title: 'Product-grade web. AI-ready apps. Growth that measures.',
      lead: 'Digital Services is MIS Solution’s build-and-grow studio — composable websites, cloud hosting, conversion systems, and AI features that ship into production, not slide decks.',
      content: (
        <>
          <div className={s.band}>
            <div className={s.bandMedia}>
              <img src={IMG.storyA} alt="Developer coding a modern web application" />
            </div>
            <div className={s.bandCopy}>
              <h3>Interfaces that feel finished</h3>
              <p>We ship responsive product UI, Core Web Vitals budgets, and clean CMS/hosting stacks — so your brand loads fast on mobile networks and still looks intentional on a boardroom screen.</p>
            </div>
          </div>
          <div className={`${s.band} ${s.bandReverse}`}>
            <div className={s.bandMedia}>
              <img src={IMG.storyB} alt="Software engineer working with code on dual screens" />
            </div>
            <div className={s.bandCopy}>
              <h3>Intelligence in the product loop</h3>
              <p>From SEO and paid acquisition to chatbots, recommendations, and automation — growth and AI plug into the same analytics and CRM paths, so every experiment has an owner and a metric.</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'capabilities',
      num: '02',
      label: 'Capabilities',
      title: 'What we offer',
      lead: 'Full-spectrum digital services to establish, grow, and maintain your online presence.',
      content: (
        <div className={s.serviceList}>
          {digitalServices.map((service) => (
            <Link key={service.id} href={`/services/${encodeURIComponent(service.slug || service.id)}?type=digi_services`}>
              <a className={s.serviceCard}>
                <div className={s.serviceThumb}>
                  {service.iconUrl ? (
                    <img src={service.iconUrl} alt="" />
                  ) : (
                    <span className={s.serviceThumbLetter}>{service.name.charAt(0)}</span>
                  )}
                </div>
                <div className={s.serviceBody}>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <span className={s.serviceMore}>Learn more →</span>
                </div>
              </a>
            </Link>
          ))}
        </div>
      ),
    },
    {
      id: 'proof',
      num: '03',
      label: 'Proof',
      title: 'Numbers that keep us honest',
      lead: 'Delivery metrics from websites, hosting, and ongoing digital programs.',
      content: (
        <div className={s.metrics}>
          {[
            { value: '200+', label: 'Websites Delivered' },
            { value: '99%', label: 'Uptime Guarantee' },
            { value: '50+', label: 'Active Clients' },
            { value: '24/7', label: 'Support Available' },
          ].map((m) => (
            <div key={m.label} className={s.metric}>
              <span className={s.metricValue}>{m.value}</span>
              <span className={s.metricLabel}>{m.label}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'method',
      num: '04',
      label: 'Method',
      title: 'Delivery method for modern products',
      lead: 'Discover → prototype → ship → learn — with CI, analytics, and growth hooks baked in from day one.',
      content: (
        <>
          <div className={s.band} style={{ marginBottom: 32 }}>
            <div className={s.bandMedia}>
              <img src={IMG.methodIntro} alt="Product team collaborating around laptops" />
            </div>
            <div className={s.bandCopy}>
              <h3>Ship the learning loop, not just the launch</h3>
              <p>Interactive prototypes and staging environments come before heavy build. After go-live, SEO, events, and experiments stay in the same backlog as features — so the product keeps compounding.</p>
            </div>
          </div>
          <div className={s.framework}>
            {[
              {
                num: '01',
                phase: 'Discover',
                title: 'Strategy & research',
                desc: 'Audience jobs-to-be-done, competitive scans, and a measurable roadmap — including AI opportunities that are realistic for your data.',
                tags: ['JTBD', 'Analytics', 'Roadmap'],
                image: IMG.step1,
                alt: 'Laptop showing code during discovery and planning',
              },
              {
                num: '02',
                phase: 'Design',
                title: 'Prototype & validate',
                desc: 'High-fidelity flows and clickable prototypes for stakeholder sign-off before engineering burn rate climbs.',
                tags: ['UX', 'Prototype', 'Sign-off'],
                image: IMG.step2,
                alt: 'Modern frontend development environment',
              },
              {
                num: '03',
                phase: 'Build',
                title: 'Develop & harden',
                desc: 'Modern stack, automated checks, device QA, and performance budgets so launch day is boring in the best way.',
                tags: ['CI/CD', 'QA', 'CWV'],
                image: IMG.step3,
                alt: 'Code editor with active software development',
              },
              {
                num: '04',
                phase: 'Grow',
                title: 'Launch & optimize',
                desc: 'Production deploy, SEO, conversion instrumentation, and iteration cycles driven by real traffic — not guesswork.',
                tags: ['SEO', 'Ads', 'Iterate'],
                image: IMG.step4,
                alt: 'Mobile and digital marketing analytics workspace',
              },
            ].map((step) => (
              <article key={step.num} className={s.frameworkStep}>
                <div className={s.frameworkMedia}>
                  <img src={step.image} alt={step.alt} />
                </div>
                <div className={s.frameworkBody}>
                  <div className={s.frameworkIndex}>
                    <span className={s.frameworkNum}>{step.num}</span>
                    <span className={s.frameworkPhase}>{step.phase}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                  <div className={s.frameworkTags}>
                    {step.tags.map((tag) => (
                      <span key={tag} className={s.frameworkTag}>{tag}</span>
                    ))}
                  </div>
                  <span className={s.frameworkWatermark} aria-hidden="true">{step.num}</span>
                </div>
              </article>
            ))}
          </div>
        </>
      ),
    },
    {
      id: 'engage',
      num: '05',
      label: 'Engage',
      title: 'Have a digital project in mind?',
      lead: 'Tell us what you’re shipping — we’ll reply with a clear path and quote.',
      content: (
        <div className={s.ctaBlock}>
          <h2>Let’s turn the brief into a product.</h2>
          <p>Website, app, hosting, growth, or AI integration — one team from concept to uptime.</p>
          <div className={s.ctaActions}>
            <Link href="/request-custom-quote"><a className={s.btnPrimary}>Get a Free Quote</a></Link>
            <Link href="/contact"><a className={s.btnSecondary}>Talk to Our Team</a></Link>
          </div>
        </div>
      ),
    },
  ]

  return (
    <PillarDetailLayout
      title="Digital Services"
      breadcrumbLabel="Digital Services"
      metaDescription="Website design, web hosting, domain registration, digital marketing, mobile apps, and AI integration by MIS Solution."
      subtitle="Composable websites, cloud hosting, growth systems, and AI features — built for how Bangladesh businesses actually sell and operate today."
      heroImage={IMG.hero}
      heroImageAlt="Analytics dashboard on a laptop"
      primaryCta={{ href: '/request-custom-quote', label: 'Get a Free Quote' }}
      secondaryCta={{ href: '/contact', label: 'Talk to Our Team' }}
      chapters={chapters}
    />
  )
}

async function loadPublicProps() {
  try {
    const { listDigitalServiceEntries } = await import('../lib/server/products')
    const services = await listDigitalServiceEntries(50)
    return { props: { services } }
  } catch (error) {
    throw error
  }
}

export const getServerSideProps = async ({ res }) => {
  const { servePublicCache } = await import('../lib/server/ttl-cache')
  return servePublicCache(res, 'page:digital-services', loadPublicProps, () => ({ props: { services: [] } }))
}

export default DigitalServices
