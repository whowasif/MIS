import React from 'react'
import Link from 'next/link'
import { PillarDetailLayout, pillarDetailStyles as s } from '../components/ui/PillarDetailLayout'

const fallbackItems = [
  { id: 'b2b-1', name: 'Data Center Solution', slug: 'data-center-solution', description: 'End-to-end enterprise data center design and deployment.' },
  { id: 'b2b-2', name: 'Structured Cabling', slug: 'structured-cabling', description: 'Reliable structured cabling for modern enterprise infrastructure.' },
  { id: 'b2b-3', name: 'CCTV Camera / IP Camera', slug: 'cctv-ip-camera', description: 'Scalable surveillance architecture for corporate security.' },
  { id: 'b2b-4', name: 'Corporate ID Card Printing', slug: 'corporate-id-printing', description: 'Bulk professional printing support for enterprise operations.' },
]

/* Unique Unsplash assets for this page only (not shared with digital / maintenance). */
const IMG = {
  hero: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1800&q=80',
  storyA: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1400&q=80',
  storyB: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
  frameworkIntro: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&w=1400&q=80',
  step1: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=900&q=80',
  step2: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
  step3: 'https://images.unsplash.com/photo-1581092162384-8987c1d64718?auto=format&fit=crop&w=900&q=80',
  step4: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
}

const EnterpriseSolutions = ({ services = [] }) => {
  const sourceItems = Array.isArray(services) && services.length > 0 ? services : fallbackItems

  const chapters = [
    {
      id: 'story',
      num: '01',
      label: 'Story',
      title: 'Cloud-ready floors. Edge-ready sites. Always-on security.',
      lead: 'Business & Corporate Solutions builds the physical layer modern enterprises actually run on — high-density racks, fiber backbones, IP surveillance, and zero-trust-ready networks designed for AI workloads and hybrid cloud.',
      content: (
        <>
          <div className={s.band}>
            <div className={s.bandMedia}>
              <img src={IMG.storyA} alt="Global network and connectivity visualization for enterprise systems" />
            </div>
            <div className={s.bandCopy}>
              <h3>Infrastructure built for today’s compute</h3>
              <p>From GPU-ready racks and structured fiber to intelligent PDUs and cooling paths — we design facilities that absorb AI training, analytics clusters, and hybrid cloud burst without ripping out last year’s plant.</p>
            </div>
          </div>
          <div className={`${s.band} ${s.bandReverse}`}>
            <div className={s.bandMedia}>
              <img src={IMG.storyB} alt="Close-up of advanced circuit board and networking hardware" />
            </div>
            <div className={s.bandCopy}>
              <h3>Security wired into the stack</h3>
              <p>IP CCTV, access control, micro-segmentation, and monitored uplinks ship as one blueprint — so identity, cameras, and traffic policies are live the day the network is, not months later as an add-on.</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'portfolio',
      num: '02',
      label: 'Portfolio',
      title: 'Enterprise solutions portfolio',
      lead: 'Project-based B2B capability for organizations that need infrastructure that lasts.',
      content: (
        <div className={s.serviceList}>
          {sourceItems.map((item) => (
            <Link key={item.id} href={`/services/${encodeURIComponent(item.slug || item.id)}?type=bus_corp_sol`}>
              <a className={s.serviceCard}>
                <div className={s.serviceThumb}>
                  {item.iconUrl ? (
                    <img src={item.iconUrl} alt="" />
                  ) : (
                    <span className={s.serviceThumbLetter}>{item.name.charAt(0)}</span>
                  )}
                </div>
                <div className={s.serviceBody}>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <span className={s.serviceMore}>View details →</span>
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
      title: 'Partnership metrics',
      lead: 'Indicators from multi-year corporate engagements across Bangladesh.',
      content: (
        <div className={s.metrics}>
          {[
            { value: '80+', label: 'B2B Projects' },
            { value: '100%', label: 'Warranty Coverage' },
            { value: '30+', label: 'Corporate Clients' },
            { value: '5yr', label: 'Avg. Partnership' },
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
      id: 'framework',
      num: '04',
      label: 'Framework',
      title: 'Delivery framework for modern builds',
      lead: 'From laser site capture to live telemetry — one accountable chain from survey to SLA, built for cloud-hybrid and always-on facilities.',
      content: (
        <>
          <div className={s.band} style={{ marginBottom: 32 }}>
            <div className={s.bandMedia}>
              <img src={IMG.frameworkIntro} alt="Engineer reviewing systems in a modern technology environment" />
            </div>
            <div className={s.bandCopy}>
              <h3>Digital twin before steel and fiber</h3>
              <p>We model capacity, latency, power, and security controls before install day — so BOQs, change windows, and commissioning checklists match the live stack you’re buying, not a paper diagram from a decade ago.</p>
            </div>
          </div>
          <div className={s.framework}>
            {[
              {
                num: '01',
                phase: 'Discover',
                title: 'Site intelligence',
                desc: '3D / laser-aware surveys, power & thermal baselines, and workload mapping for AI, storage, and edge nodes — not clipboard walkthroughs alone.',
                tags: ['Capacity map', 'Thermal', 'Edge ready'],
                image: IMG.step1,
                alt: 'Engineer assessing industrial technology systems on site',
              },
              {
                num: '02',
                phase: 'Architect',
                title: 'Solution design',
                desc: 'Reference architectures for hybrid cloud, zero-trust segmentation, and smart CCTV — with BOQ, milestones, and acceptance tests you can audit.',
                tags: ['Zero-trust', 'Hybrid cloud', 'BOQ'],
                image: IMG.step2,
                alt: 'Abstract visualization of advanced AI and computing systems',
              },
              {
                num: '03',
                phase: 'Deploy',
                title: 'Precision deployment',
                desc: 'Certified install, fiber & copper certification, firmware baselines, and automated smoke tests before cutover — documented for ops handoff.',
                tags: ['Fiber cert', 'Automation', 'Cutover'],
                image: IMG.step3,
                alt: 'Technician commissioning advanced industrial equipment',
              },
              {
                num: '04',
                phase: 'Operate',
                title: 'Warranty & observability',
                desc: 'SLA response with proactive monitoring options — patch windows, camera health, and uplink alerts so issues surface before users do.',
                tags: ['SLA', 'Telemetry', 'Proactive'],
                image: IMG.step4,
                alt: 'Advanced AI and robotics systems representing modern operations',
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
      title: 'Need a corporate IT partner?',
      lead: 'From data centers to security systems — let’s scope the next build together.',
      content: (
        <div className={s.ctaBlock}>
          <h2>Request a proposal for your next site.</h2>
          <p>Share the facility, timeline, and constraints — we’ll return a clear technical path.</p>
          <div className={s.ctaActions}>
            <Link href="/request-custom-quote"><a className={s.btnPrimary}>Request a Proposal</a></Link>
            <Link href="/contact"><a className={s.btnSecondary}>Schedule a Consultation</a></Link>
          </div>
        </div>
      ),
    },
  ]

  return (
    <PillarDetailLayout
      title={<>Business & Corporate<br />Solutions</>}
      breadcrumbLabel="Business & Corporate"
      metaDescription="Enterprise-grade IT infrastructure, networking, security systems, and project-based B2B solutions by MIS Solution."
      subtitle="Hybrid-ready infrastructure, zero-trust networking, IP surveillance, and large B2B deployments — engineered for AI-era facilities across Bangladesh."
      heroImage={IMG.hero}
      heroImageAlt="Enterprise data center server racks"
      primaryCta={{ href: '/request-custom-quote', label: 'Request a Proposal' }}
      secondaryCta={{ href: '/contact', label: 'Schedule a Consultation' }}
      chapters={chapters}
    />
  )
}

async function loadPublicProps() {
  try {
    const { listBusinessSolutionEntries } = await import('../lib/server/products')
    const services = await listBusinessSolutionEntries(120)
    return { props: { services } }
  } catch (error) {
    throw error
  }
}

export const getServerSideProps = async ({ res }) => {
  const { servePublicCache } = await import('../lib/server/ttl-cache')
  return servePublicCache(res, 'page:enterprise', loadPublicProps, () => ({ props: { services: [] } }))
}

export default EnterpriseSolutions
