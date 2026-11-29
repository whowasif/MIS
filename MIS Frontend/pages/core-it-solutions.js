import React, { useEffect, useRef, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import Navigation from '../components/navigation'
import Footer from '../components/footer'
import { HeroSection2 } from '../components/ui/HeroSection2'
import { PillarsAccordion } from '../components/ui/PillarsAccordion'

const useInView = (threshold = 0.15) => {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => { if (e.isIntersecting) setIsVisible(true) }, { threshold })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])
  return [ref, isVisible]
}

const FadeIn = ({ children, delay = 0, direction = 'up' }) => {
  const [ref, isVisible] = useInView(0.1)
  const transform = direction === 'up' ? 'translateY(40px)' : direction === 'left' ? 'translateX(-40px)' : direction === 'right' ? 'translateX(40px)' : 'translateY(40px)'
  return (
    <div ref={ref} style={{ opacity: isVisible ? 1 : 0, transform: isVisible ? 'none' : transform, transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  )
}

const CoreITSolutions = ({ digitalServices = [], businessSolutions = [], maintenanceServices = [] }) => {
  return (
    <>
      <div className="cit-page">
        <Head>
          <title>Core IT Solutions - MIS Solution</title>
          <meta property="og:title" content="Core IT Solutions - MIS Solution" />
          <meta name="description" content="Comprehensive IT solutions — digital services, enterprise infrastructure, and maintenance support." />
        </Head>
        <Navigation />

        {/* HERO — split editorial */}
        <section className="hero-section cit-hero cit-hero-split">
          <HeroSection2
            title={(
              <>
                Core IT
                <br />
                <span className="hs-title-accent">Built to Last</span>
              </>
            )}
            subtitle="Digital services, enterprise infrastructure, and maintenance — one team from concept to uptime across Bangladesh."
            callToAction={{
              text: 'SCHEDULE A CONSULTATION',
              href: '/request-custom-quote',
            }}
            backgroundImage="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1800&q=80"
            contactInfo={{
              phone: '02-41021991',
              address: 'Kalabagan, Dhaka 1205',
            }}
          />
        </section>

        <PillarsAccordion
          pillars={[
            {
              id: 'digital',
              num: '01',
              title: 'Digital Services',
              href: '/digital-services',
              image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=80',
              imageAlt: 'Analytics dashboard on a laptop',
              description: 'Website design & development, domain & hosting, digital marketing, SEO, and custom mobile app development to build your complete digital presence.',
              tags: (digitalServices.length > 0
                ? digitalServices.slice(0, 6).map((s) => s.name)
                : ['Web Development', 'Hosting & Domain', 'Digital Marketing', 'Mobile Apps', 'E-commerce', 'AI & ML']),
            },
            {
              id: 'enterprise',
              num: '02',
              title: 'Business & Corporate',
              href: '/enterprise-solutions',
              image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1600&q=80',
              imageAlt: 'Enterprise data center server racks',
              description: 'Enterprise-grade data centers, structured cabling, CCTV surveillance, networking infrastructure, and large-scale B2B project deployments.',
              tags: ['Data Centers', 'Structured Cabling', 'CCTV & Security', 'Networking'],
            },
            {
              id: 'maintenance',
              num: '03',
              title: 'Maintenance & Support',
              href: '/maintenance-support',
              image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1600&q=80',
              imageAlt: 'Technician working on hardware equipment',
              description: 'Annual IT maintenance contracts, rapid on-call repairs & troubleshooting, and project-based hardware installation and delivery services.',
              tags: ['AMC Contracts', 'On-call Repairs', 'Installation', 'Troubleshooting'],
            },
          ]}
        />

        {/* HOW WE WORK - Colored Cards */}
        <section className="cit-process">
          <div className="cit-container">
            <FadeIn><div className="cit-section-head"><h2>Our Methodology</h2><p>A proven framework that guarantees timely delivery of high-quality solutions.</p></div></FadeIn>
            <div className="cit-process-cards">
              {[
                { num: '01', title: 'Assessment & Planning', desc: 'Architecture review, risk analysis, and requirements gathering to define the perfect roadmap.', color: '#ffe4ec' },
                { num: '02', title: 'Design & Prototyping', desc: 'Wireframes, system design, and interactive prototypes for validation before development.', color: '#e4ffe8' },
                { num: '03', title: 'Development & Deployment', desc: 'Agile sprints, rigorous testing, CI/CD pipelines, and seamless go-live execution.', color: '#e4ecff' },
                { num: '04', title: 'Support & Optimization', desc: 'Ongoing monitoring, performance tuning, security patches, and continuous improvement.', color: '#f3e4ff' },
              ].map((step, i) => (
                <FadeIn key={step.num} delay={i * 0.12}>
                  <div className="cit-process-card" style={{ '--card-bg': step.color }}>
                    <span className="cit-process-num">{step.num}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES - Colored Icon Cards on Dark */}
        <section className="cit-industries">
          <div className="cit-container">
            <FadeIn><div className="cit-section-head"><h2>Industries We Serve</h2><p>Deep domain expertise across diverse sectors enables tailored technology solutions.</p></div></FadeIn>
            <FadeIn delay={0.2}>
              <div className="cit-industry-grid">
                {[
                  { name: 'Finance & Banking', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/></svg>, color: '#22d3ee' },
                  { name: 'E-commerce', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>, color: '#a78bfa' },
                  { name: 'Telecom', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>, color: '#34d399' },
                  { name: 'Real Estate', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>, color: '#fb923c' },
                  { name: 'Healthcare', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>, color: '#f472b6' },
                  { name: 'Education', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/></svg>, color: '#60a5fa' },
                  { name: 'Logistics', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>, color: '#f7e500' },
                  { name: 'Manufacturing', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/></svg>, color: '#94a3b8' },
                  { name: 'Retail', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>, color: '#4ade80' },
                  { name: 'Government', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, color: '#818cf8' },
                  { name: 'Startups', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>, color: '#fbbf24' },
                  { name: 'NGO & Non-Profit', icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>, color: '#fb7185' },
                ].map(item => (
                  <div key={item.name} className="cit-industry-card" style={{ '--ind-color': item.color }}>
                    <div className="cit-industry-icon">{item.icon}</div>
                    <span className="cit-industry-name">{item.name}</span>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        {/* TECH - Real Logos Marquee on Transparent BG */}
        <section className="cit-tech">
          <div className="cit-container">
            <FadeIn><div className="cit-section-head"><h2>Technologies We Work With</h2><p>Modern tools and platforms to deliver scalable, future-proof solutions.</p></div></FadeIn>
          </div>
          <div className="cit-marquee-wrap">
            <div className="cit-marquee-track">
              {[
                { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
                { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
                { name: 'TensorFlow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
                { name: 'PyTorch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
                { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                { name: 'OpenCV', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
                { name: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
                { name: 'Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
                { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
                { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
                { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
                { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
                { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
                { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg' },
                { name: 'WordPress', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg' },
                { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
                { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
                { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
                { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
                { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
                { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
                { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
                { name: 'Nginx', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg' },
                { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
                { name: 'Jupyter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
                { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
                { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
                { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
                { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                { name: 'Next.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg' },
                { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
                { name: 'TensorFlow', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg' },
                { name: 'PyTorch', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg' },
                { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                { name: 'OpenCV', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg' },
                { name: 'PHP', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
                { name: 'Laravel', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
                { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
                { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
                { name: 'AWS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg' },
                { name: 'Azure', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg' },
                { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
                { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-original.svg' },
                { name: 'WordPress', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg' },
                { name: 'Flutter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
                { name: 'Java', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
                { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
                { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
                { name: 'Linux', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
                { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
                { name: 'Firebase', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
                { name: 'Nginx', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg' },
                { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
                { name: 'Jupyter', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
                { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
                { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
                { name: 'Bootstrap', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg' },
              ].map((tech, i) => (
                <div key={i} className="cit-tech-item">
                  <img src={tech.logo} alt={tech.name} width="32" height="32" />
                  <span>{tech.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY US */}
        <section className="cit-why">
          <div className="cit-container">
            <FadeIn><div className="cit-section-head"><h2>Why Enterprises Choose Us</h2><p>Combining deep expertise with client-first philosophy to deliver measurable results.</p></div></FadeIn>
            <div className="cit-why-grid">
              {[
                { icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, title: 'Proven Expertise', desc: 'A decade of mission-critical IT solutions across diverse industries.' },
                { icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, title: '24/7 Availability', desc: 'Round-the-clock support ensures zero disruption to your operations.' },
                { icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>, title: 'Tailored Solutions', desc: 'Every engagement is customized — no cookie-cutter approaches.' },
                { icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>, title: 'Scalable Architecture', desc: 'Solutions designed to grow seamlessly from startup to enterprise.' },
              ].map((item, i) => (
                <FadeIn key={item.title} delay={i * 0.1}>
                  <div className="cit-why-card">
                    <div className="cit-why-icon">{item.icon}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cit-cta">
          <div className="cit-cta-bg"><img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1800&q=80" alt="" /><div className="cit-cta-overlay" /></div>
          <div className="cit-container" style={{ position: 'relative', zIndex: 2 }}>
            <FadeIn>
              <h2>Ready to Transform Your IT Infrastructure?</h2>
              <p>Partner with us to build technology solutions that drive real business outcomes.</p>
              <div className="cit-cta-btns">
                <Link href="/request-custom-quote"><a className="cit-btn cit-btn-glow">Request a Quote</a></Link>
                <Link href="/contact"><a className="cit-btn cit-btn-ghost">Contact Us</a></Link>
              </div>
            </FadeIn>
          </div>
        </section>

        <Footer />
      </div>

      <style jsx>{`
        .cit-page { --accent: #f7e500; --dark: #0a101b; --dark2: #141c2b; width: 100%; }
        .cit-container { max-width: 1180px; margin: 0 auto; padding: 0 24px; }
        .cit-section-head { text-align: center; margin-bottom: 48px; }
        .cit-section-head h2 { margin: 0; font-size: clamp(28px, 4vw, 40px); font-weight: 800; color: #111827; }
        .cit-section-head p { margin: 12px auto 0; font-size: 16px; color: #6b7280; max-width: 540px; }
        .cit-section-head-light h2 { color: #fff; }
        .cit-section-head-light p { color: rgba(255,255,255,0.6); }

        /* HERO — split editorial */
        .cit-hero-split.hero-section {
          display: flex;
          flex-direction: column;
          background: #f8f8f8;
          min-height: auto;
          height: auto;
          align-items: stretch;
          border-bottom: 0;
        }
        .cit-hero-split :global(.hs-title-accent) { color: #c9a400; }
        .cit-btn { display: inline-flex; align-items: center; gap: 8px; padding: 15px 30px; border-radius: 12px; font-size: 15px; font-weight: 700; text-decoration: none; transition: all 0.2s; }
        .cit-btn-glow { background: var(--accent); color: var(--dark); box-shadow: 0 4px 20px rgba(247,229,0,0.25); }
        .cit-btn-glow:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(247,229,0,0.4); }
        .cit-btn-ghost { background: transparent; color: #fff; border: 2px solid rgba(255,255,255,0.25); }
        .cit-btn-ghost:hover { border-color: var(--accent); color: var(--accent); transform: translateY(-2px); }
        .cit-btn-ghost-dark { background: transparent; color: var(--dark); border: 2px solid var(--dark); }
        .cit-btn-ghost-dark:hover { background: var(--dark); color: var(--accent); transform: translateY(-2px); }

        /* PROCESS */
        .cit-process { padding: 90px 0; background: transparent; }
        .cit-process-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 18px; }
        .cit-process-card { padding: 28px 22px; border-radius: 18px; background: var(--card-bg); min-height: 220px; display: flex; flex-direction: column; position: relative; overflow: hidden; transition: transform 0.25s; }
        .cit-process-card:hover { transform: translateY(-4px); }
        .cit-process-num { font-size: 64px; font-weight: 900; color: rgba(10,16,27,0.06); position: absolute; top: 10px; right: 16px; line-height: 1; }
        .cit-process-card h3 { margin: 0 0 10px; font-size: 17px; font-weight: 700; color: var(--dark); }
        .cit-process-card p { margin: 0; font-size: 13px; color: #4b5563; line-height: 1.65; }

        /* INDUSTRIES - Transparent Background */
        .cit-industries { padding: 80px 0; background: transparent; }
        .cit-industry-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); gap: 16px; }
        .cit-industry-card { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 24px 14px; border-radius: 16px; background: #fff; border: 1px solid #e5e7eb; transition: all 0.3s; cursor: default; text-align: center; box-shadow: 0 2px 8px rgba(0,0,0,0.03); }
        .cit-industry-card:hover { border-color: var(--ind-color); transform: translateY(-4px); box-shadow: 0 12px 32px rgba(0,0,0,0.08); }
        .cit-industry-icon { width: 48px; height: 48px; border-radius: 14px; background: color-mix(in srgb, var(--ind-color) 12%, white); border: 1px solid color-mix(in srgb, var(--ind-color) 25%, transparent); display: flex; align-items: center; justify-content: center; color: var(--ind-color); transition: all 0.3s; }
        .cit-industry-card:hover .cit-industry-icon { background: var(--ind-color); color: #fff; border-color: var(--ind-color); }
        .cit-industry-name { font-size: 13px; font-weight: 600; color: #374151; line-height: 1.3; }

        /* TECH - Logo Marquee Transparent Infinite */
        .cit-tech { padding: 64px 0; background: transparent; overflow: hidden; }
        .cit-tech .cit-section-head { margin-bottom: 32px; }
        .cit-marquee-wrap { overflow: hidden; mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent); -webkit-mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent); }
        .cit-marquee-track { display: flex; gap: 40px; animation: marquee 50s linear infinite; width: max-content; align-items: center; }
        .cit-tech-item { display: flex; align-items: center; gap: 10px; flex-shrink: 0; opacity: 0.75; transition: opacity 0.2s, transform 0.2s; }
        .cit-tech-item:hover { opacity: 1; transform: scale(1.08); }
        .cit-tech-item img { width: 32px; height: 32px; object-fit: contain; }
        .cit-tech-item span { font-size: 15px; font-weight: 600; color: #374151; white-space: nowrap; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

        /* WHY US */
        .cit-why { padding: 90px 0; background: #f8fafc; }
        .cit-why-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .cit-why-card { padding: 28px; border-radius: 16px; background: #fff; border: 1px solid #e5e7eb; transition: all 0.25s; }
        .cit-why-card:hover { border-color: var(--accent); transform: translateY(-4px); box-shadow: 0 16px 40px rgba(0,0,0,0.06); }
        .cit-why-icon { width: 48px; height: 48px; border-radius: 14px; background: var(--dark); display: flex; align-items: center; justify-content: center; color: var(--accent); margin-bottom: 16px; }
        .cit-why-card h3 { margin: 0 0 8px; font-size: 17px; font-weight: 700; color: #111827; }
        .cit-why-card p { margin: 0; font-size: 14px; color: #6b7280; line-height: 1.65; }

        /* CTA */
        .cit-cta { position: relative; padding: 100px 24px; text-align: center; overflow: hidden; }
        .cit-cta-bg { position: absolute; inset: 0; }
        .cit-cta-bg img { width: 100%; height: 100%; object-fit: cover; }
        .cit-cta-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(10,16,27,0.92) 0%, rgba(10,16,27,0.85) 100%); }
        .cit-cta h2 { margin: 0; font-size: clamp(26px, 4vw, 38px); font-weight: 800; color: #fff; }
        .cit-cta p { margin: 14px 0 0; font-size: 17px; color: rgba(255,255,255,0.6); max-width: 500px; margin-left: auto; margin-right: auto; }
        .cit-cta-btns { display: flex; gap: 14px; justify-content: center; margin-top: 32px; flex-wrap: wrap; }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .cit-process-cards { grid-template-columns: repeat(2, 1fr); }
          .cit-why-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .cit-process-cards { grid-template-columns: 1fr; }
          .cit-why-grid { grid-template-columns: 1fr; }
          .cit-industry-tags { gap: 8px; }
          .cit-tag { padding: 9px 16px; font-size: 12px; }
        }
      `}</style>
    </>
  )
}

async function loadPublicProps() {
  try {
    const { listDigitalServiceEntries, listBusinessSolutionEntries, listMaintenanceSupportEntries } = await import('../lib/server/products')
    const [digitalServices, businessSolutions, maintenanceServices] = await Promise.all([
      listDigitalServiceEntries(6), listBusinessSolutionEntries(6), listMaintenanceSupportEntries(6),
    ])
    return { props: { digitalServices, businessSolutions, maintenanceServices } }
  } catch (error) {
    throw error
  }
}

export const getServerSideProps = async ({ res }) => {
  const { servePublicCache } = await import('../lib/server/ttl-cache')
  return servePublicCache(res, 'page:core-it', loadPublicProps, () => ({
    props: { digitalServices: [], businessSolutions: [], maintenanceServices: [] },
  }))
}

export default CoreITSolutions
