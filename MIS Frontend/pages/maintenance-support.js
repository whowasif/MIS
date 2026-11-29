import React from 'react'
import Link from 'next/link'
import { PillarDetailLayout, pillarDetailStyles as s } from '../components/ui/PillarDetailLayout'

const fallbackServices = [
  { id: 'maintenance-1', name: 'Yearly IT Maintenance Contract', slug: 'yearly-it-maintenance', description: 'Annual coverage for preventive checks, monitoring, upgrades, and support response.' },
  { id: 'maintenance-2', name: 'On-call Repairs & Troubleshooting', slug: 'on-call-repairs', description: 'Fast-response repair support for desktops, servers, network devices, and office systems.' },
  { id: 'maintenance-3', name: 'Project Basis Installation & Delivery', slug: 'project-installation', description: 'Project-based setup and commissioning for IT hardware, network, and corporate rollouts.' },
]

const covered = [
  'Desktop & Laptop Systems',
  'Servers & Storage',
  'Network Switches & Routers',
  'Printers & Peripherals',
  'CCTV & Security Systems',
  'UPS & Power Solutions',
  'Software & OS Issues',
  'Data Backup & Recovery',
]

/* Unique Unsplash assets for this page only (not shared with digital / enterprise). */
const IMG = {
  hero: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1800&q=80',
  storyA: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=80',
  storyB: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1400&q=80',
  methodIntro: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1400&q=80',
  step1: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
  step2: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=900&q=80',
  step3: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80',
  step4: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80',
}

const MaintenanceSupport = ({ services = [] }) => {
  const supportItems = Array.isArray(services) && services.length > 0 ? services : fallbackServices

  const chapters = [
    {
      id: 'story',
      num: '01',
      label: 'Story',
      title: 'Monitor first. Repair fast. Hand over clean.',
      lead: 'Maintenance & Support is MIS Solution’s uptime practice — AMC with remote visibility, on-call engineers for hybrid fleets, and install projects documented for the next shift.',
      content: (
        <>
          <div className={s.band}>
            <div className={s.bandMedia}>
              <img src={IMG.storyA} alt="Engineer performing preventive maintenance on equipment" />
            </div>
            <div className={s.bandCopy}>
              <h3>Prevention with a live pulse</h3>
              <p>Firmware baselines, patch windows, and health checks on endpoints, servers, and network gear — so failures show up as alerts and trends, not as a quiet floor that suddenly stops.</p>
            </div>
          </div>
          <div className={`${s.band} ${s.bandReverse}`}>
            <div className={s.bandMedia}>
              <img src={IMG.storyB} alt="Technician diagnosing hardware with diagnostic tools" />
            </div>
            <div className={s.bandCopy}>
              <h3>Human response when it matters</h3>
              <p>On-call repairs for desktops, servers, CCTV, and switches — diagnose, replace, restore, and leave a clear trail so the next incident isn’t starting from zero.</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'plans',
      num: '02',
      label: 'Plans',
      title: 'Support & maintenance plans',
      lead: 'Flexible coverage so systems stay healthy and teams stay productive.',
      content: (
        <div className={s.serviceList}>
          {supportItems.map((item) => (
            <Link key={item.id} href={`/services/${encodeURIComponent(item.slug || item.id)}?type=service_maintenance`}>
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
                  <span className={s.serviceMore}>Learn more →</span>
                </div>
              </a>
            </Link>
          ))}
        </div>
      ),
    },
    {
      id: 'coverage',
      num: '03',
      label: 'Coverage',
      title: 'What our support covers',
      lead: 'End-to-end coverage across the IT ecosystem you already run.',
      content: (
        <div className={s.chipGrid}>
          {covered.map((label) => (
            <div key={label} className={s.chip}>
              <span className={s.chipDot} aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'method',
      num: '04',
      label: 'Method',
      title: 'Support method for always-on floors',
      lead: 'From telemetry and AMC cadences to incident restore and clean handoff — a modern ops loop, not a vague “call us if it breaks.”',
      content: (
        <>
          <div className={s.metrics} style={{ marginBottom: 28 }}>
            {[
              { value: '4hr', label: 'Avg. Response Time' },
              { value: '99%', label: 'SLA Compliance' },
              { value: '500+', label: 'Issues Resolved' },
              { value: '365d', label: 'Coverage Available' },
            ].map((m) => (
              <div key={m.label} className={s.metric}>
                <span className={s.metricValue}>{m.value}</span>
                <span className={s.metricLabel}>{m.label}</span>
              </div>
            ))}
          </div>
          <div className={s.band} style={{ marginBottom: 32 }}>
            <div className={s.bandMedia}>
              <img src={IMG.methodIntro} alt="Field engineer working with advanced industrial systems" />
            </div>
            <div className={s.bandCopy}>
              <h3>Runbooks over guesswork</h3>
              <p>Every AMC and on-call engagement gets asset context, escalation paths, and close-out notes — so remote triage and on-site work share the same picture of your estate.</p>
            </div>
          </div>
          <div className={s.framework}>
            {[
              {
                num: '01',
                phase: 'Prevent',
                title: 'Monitor & maintain',
                desc: 'Scheduled checks, patch cadence, and health signals across endpoints and infrastructure before users feel the pain.',
                tags: ['AMC', 'Patching', 'Health'],
                image: IMG.step1,
                alt: 'Team reviewing systems during preventive maintenance planning',
              },
              {
                num: '02',
                phase: 'Respond',
                title: 'Triage & dispatch',
                desc: 'SLA clocks, remote diagnosis where possible, and the right engineer on site with the right spare path when hardware fails.',
                tags: ['SLA', 'Remote', 'On-site'],
                image: IMG.step2,
                alt: 'Secure operations and incident response environment',
              },
              {
                num: '03',
                phase: 'Restore',
                title: 'Repair & verify',
                desc: 'Fix, replace, re-image, or reconfigure — then verify network, backups, and security posture before declaring green.',
                tags: ['Repair', 'Verify', 'Backup'],
                image: IMG.step3,
                alt: 'Professionals coordinating a technical restore',
              },
              {
                num: '04',
                phase: 'Stabilize',
                title: 'Handoff & improve',
                desc: 'Documented close-out, recurring risk notes, and install projects that leave labeled, commissioned systems for the next shift.',
                tags: ['Docs', 'Install', 'Improve'],
                image: IMG.step4,
                alt: 'Team collaborating on post-incident improvement',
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
      title: 'Need reliable IT support?',
      lead: 'Get a maintenance plan sized to your operations and budget.',
      content: (
        <div className={`${s.ctaBlock} ${s.ctaBlockAccent}`}>
          <h2>Build a support plan that fits the floor.</h2>
          <p>AMC, on-call, or project install — scoped with monitoring and clear SLAs, not vague promises.</p>
          <div className={s.ctaActions}>
            <Link href="/request-custom-quote"><a className={s.btnGhost}>Get a Support Quote</a></Link>
            <Link href="/contact"><a className={s.btnSecondary} style={{ borderColor: 'rgba(10,16,27,0.35)', color: '#0a101b' }}>Contact Support Team</a></Link>
          </div>
        </div>
      ),
    },
  ]

  return (
    <PillarDetailLayout
      title={<>Maintenance &<br />Support</>}
      breadcrumbLabel="Maintenance & Support"
      metaDescription="IT maintenance contracts, monitored AMC, on-call repairs, troubleshooting, and project-based installation services by MIS Solution."
      subtitle="Monitored AMC, fast on-call repair, and documented installs — built for hybrid fleets and always-on offices across Bangladesh."
      heroImage={IMG.hero}
      heroImageAlt="Technician working on hardware equipment"
      primaryCta={{ href: '/request-custom-quote', label: 'Get a Support Quote' }}
      secondaryCta={{ href: '/contact', label: 'Contact Support Team' }}
      chapters={chapters}
    />
  )
}

async function loadPublicProps() {
  try {
    const { listMaintenanceSupportEntries } = await import('../lib/server/products')
    const services = await listMaintenanceSupportEntries(60)
    return { props: { services } }
  } catch (error) {
    throw error
  }
}

export const getServerSideProps = async ({ res }) => {
  const { servePublicCache } = await import('../lib/server/ttl-cache')
  return servePublicCache(res, 'page:maintenance', loadPublicProps, () => ({ props: { services: [] } }))
}

export default MaintenanceSupport
