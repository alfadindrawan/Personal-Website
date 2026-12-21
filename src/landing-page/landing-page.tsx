import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import './landing-page.css'

// Default local portrait from public/picture/Foto.png (easy to swap here or via portraitSrc prop)
const DEFAULT_PORTRAIT_SRC = '/picture/Foto.png'

interface TimelineEntry {
  title: string
  organization: string
  period: string
  description?: string
  icon?: ReactNode
}

interface StackItem {
  name: string
  role: string
  image: string
}

interface ContactCardItem {
  label: string
  value: string
  icon: ReactNode
}

const EDUCATIONS: readonly TimelineEntry[] = [
  {
    title: 'Bachelor of Informatics Engineering',
    organization: 'Indonesian Muslim University',
    period: '2018 to 2023',
    //description:
      //'Gained hands-on experience in UX research, prototyping, wireframing, and usability testing, focusing on seamless, user-friendly digital experiences.',
  },
  {
    title: 'Student',
    organization: 'SMAN 3 Makassar',
    period: '2015 to 2018',
    //description:
      //'Completed a comprehensive program focused on designing user-centered digital products, integrating aesthetics and functionality through practical design principles.',
  },
  {
    title: 'Student',
    organization: 'SMPN 18 Makassar',
    period: '2012 to 2015',
    // description:
      //'Completed a comprehensive program focused on designing user-centered digital products, integrating aesthetics and functionality through practical design principles.',
  }
]

const STACK_ITEMS: readonly StackItem[] = [
  {
    name: 'Figma',
    role: 'Design Tool',
    image:
      'https://framerusercontent.com/images/4b2fpNvYCvhYBqwp9rPVlJorlNk.png?width=138&height=138',
  },
  {
    name: 'Framer',
    role: 'No Code Development',
    image:
      'https://framerusercontent.com/images/sL2KEMjxFoYOJ2JvhSZOnijW984.png?width=132&height=132',
  },
  {
    name: 'Lemon Squeezy',
    role: 'Payment',
    image:
      'https://framerusercontent.com/images/RP5D3z5BMdzfFDzDNh9ZmPBqbU.png?width=132&height=132',
  },
  {
    name: 'Notion',
    role: 'Notes & Docs',
    image:
      'https://framerusercontent.com/images/zy8gPU1X9WIeJWncD33qyI8Hq4.png?width=132&height=132',
  },
  {
    name: 'Illustrator',
    role: 'Vector Graphics',
    image:
      'https://framerusercontent.com/images/jmiwP3mzhUgb1nHpItcpNXnGgw.png?width=132&height=132',
  },
  {
    name: 'SS Icons',
    role: 'Icon Library',
    image:
      'https://framerusercontent.com/images/hTq8D9NdbIha8Pa9NNi25ZYoiGI.png?width=132&height=132',
  },
]

const CERTIFICATIONS: readonly TimelineEntry[] = [
  {
    title: 'Introduction to Web Accessibility',
    organization: 'W3Cx on edX',
    period: '2023',
    description:
      'Learned how to design websites that everyone can use, with clear structure, readable contrast and easy keyboard navigation.',
  },
  {
    title: 'Google UX Design Professional Certificate',
    organization: 'Google on Coursera',
    period: '2022',
    description:
      'Practiced the full design process, from user research and wireframes to prototypes and usability tests.',
  },
  {
    title: 'Adobe Certified Professional',
    organization: 'Graphic Design & Illustration Using Adobe Illustrator',
    period: '2021',
    description:
      'Passed the Adobe exam on vector graphics, layout and preparing artwork for print and screen.',
  },
]

function CirclumLogo() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="8" fill="#304B8E" />
      <path
        d="M11 13.5C11 11.567 12.567 10 14.5 10H23.5C24.328 10 25 10.672 25 11.5C25 12.328 24.328 13 23.5 13H15.5C14.672 13 14 13.672 14 14.5V21.5C14 22.328 14.672 23 15.5 23H23.5C24.328 23 25 23.672 25 24.5C25 25.328 24.328 26 23.5 26H14.5C12.567 26 11 24.433 11 22.5V13.5Z"
        fill="#83D7EA"
      />
      <path
        d="M18 16.25C18 15.56 18.56 15 19.25 15H24.25C24.94 15 25.5 15.56 25.5 16.25C25.5 16.94 24.94 17.5 24.25 17.5H19.25C18.56 17.5 18 16.94 18 16.25Z"
        fill="#F0EFE0"
      />
    </svg>
  )
}

function CoreOsLogo() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="8" fill="#304B8E" />
      <path
        d="M18 7.5L27 12.75V23.25L18 28.5L9 23.25V12.75L18 7.5Z"
        stroke="#F0EFE0"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 13.5L21 18L16 22.5"
        stroke="#83D7EA"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function PixelSquareLogo() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="36" height="36" rx="8" fill="#304B8E" />
      <rect x="15" y="9" width="6" height="6" rx="1" fill="#83D7EA" />
      <rect x="9" y="15" width="6" height="6" rx="1" fill="#F0EFE0" />
      <rect x="21" y="15" width="6" height="6" rx="1" fill="#F0EFE0" />
      <rect x="15" y="21" width="6" height="6" rx="1" fill="#83D7EA" />
    </svg>
  )
}

const EXPERIENCES: readonly TimelineEntry[] = [
  {
    title: 'Web Fullstack Developer',
    organization: 'Purwadhika',
    period: '2026',
    icon: <CirclumLogo />,
    description:
      'Full-stack web developer bootcamp at Purwadhika',
  },
  {
    title: 'Graphic Design and Video Editor',
    organization: 'PIP Makassar',
    period: '2023 to 2026',
    icon: <CoreOsLogo />,
    description:
      'As a graphic design content creator and video editor at Politeknik Ilmu Pelayaran Makassar, my role is to design visual assets—such as posters, infographics, banners, and social media content—and edit event documentation videos, institutional profiles, and publication campaign materials to deliver institutional messages informatively, engagingly, and in alignment with the official visual identity.',
  },
  {
    title: 'IT Support',
    organization: 'PIP Makassar',
    period: '2023 to 2026',
    icon: <PixelSquareLogo />,
    description:
      'As an IT Support specialist, my job is to keep devices, networks, accounts, and office applications running smoothly by handling technical troubleshooting, software/hardware installations, and helping employees resolve day-to-day IT issues so their work isnt disrupted.'
  },
]

const CONTACT_ITEMS: readonly ContactCardItem[] = [
  {
    label: 'Contact No',
    value: '+62 853 4399 2780',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'alfadindrawan009@gmail.com',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    ),
  },
  {
    label: 'Address',
    value: 'Jl. Dg. Tata I, BTN Tabariah G 10 No. 20, Makassar, Sul-Sel',
    icon: (
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
]

function useRevealOnScroll<T extends HTMLElement>() {
  const ref = useRef<T | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, visible }
}

function RevealBlock({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode
  className?: string
  delayMs?: number
}) {
  const { ref, visible } = useRevealOnScroll<HTMLDivElement>()

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      } ${className}`}
    >
      {children}
    </div>
  )
}

function SectionHeader({
  icon,
  title,
  lightText = false,
}: {
  icon: ReactNode
  title: string
  lightText?: boolean
}) {
  const colorClass = lightText ? 'text-[#F0EFE0]' : 'text-[#304B8E]'
  return (
    <RevealBlock>
      <div className="flex items-center gap-[10px]">
        <span className={`${colorClass} shrink-0`}>{icon}</span>
        <h2 className={`text-[24px] font-medium leading-[1.4] ${colorClass}`}>
          {title}
        </h2>
      </div>
    </RevealBlock>
  )
}

function TimelineCard({
  entry,
  delayMs = 0,
  variant = 'cream-bg',
}: {
  entry: TimelineEntry
  delayMs?: number
  variant?: 'cream-bg' | 'sky-bg'
}) {
  const isSkyBg = variant === 'sky-bg'

  return (
    <RevealBlock delayMs={delayMs}>
      <article
        className={`w-full rounded-[12px] p-[24px] border ${
          isSkyBg
            ? 'bg-[#F0EFE0] border-[#4688BD]/40'
            : 'bg-[#83D7EA]/20 border-[#4688BD]/35'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]">
          <div className="flex items-center gap-[14px]">
            {entry.icon}
            <div>
              <h3 className="text-[20px] font-medium leading-[1.4] text-[#304B8E]">
                {entry.title}
              </h3>
              <p className="text-[14px] font-medium leading-[1.6] text-[#4688BD]">
                {entry.organization}
              </p>
            </div>
          </div>
          <span
            className={`self-start sm:self-center shrink-0 rounded-[4px] px-[12px] py-[4px] text-[14px] font-medium leading-[1.6] text-[#F0EFE0] ${
              isSkyBg ? 'bg-[#4688BD]' : 'bg-[#304B8E]'
            }`}
          >
            {entry.period}
          </span>
        </div>
        <hr className="my-[16px] border-0 border-t border-[#4688BD]/25" />
        <p className="text-[16px] font-medium leading-[1.6] text-[#304B8E]/85">
          {entry.description}
        </p>
      </article>
    </RevealBlock>
  )
}

function StackCard({
  item,
  delayMs = 0,
}: {
  item: StackItem
  delayMs?: number
}) {
  return (
    <RevealBlock delayMs={delayMs}>
      <div className="bg-[#304B8E] border border-[#83D7EA]/35 rounded-[12px] px-[20px] py-[16px] flex items-center gap-[16px]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-[48px] h-[48px] rounded-[8px] border border-[#83D7EA]/30 object-cover shrink-0"
        />
        <div className="min-w-0">
          <h3 className="text-[20px] font-medium leading-[1.4] text-[#F0EFE0] truncate">
            {item.name}
          </h3>
          <p className="text-[14px] font-medium leading-[1.6] text-[#83D7EA] truncate">
            {item.role}
          </p>
        </div>
      </div>
    </RevealBlock>
  )
}

const NAV_ITEMS = [
  { id: 'about', label: 'Home' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'stack', label: 'Stack' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const

function NavbarHeader() {
  const [activeId, setActiveId] = useState<string>('about')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id)
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting)
        if (visibleEntry) {
          setActiveId(visibleEntry.target.id)
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setActiveId(id)
    }
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-[#304B8E]/92 backdrop-blur-md border-b border-[#83D7EA]/20">
      <div className="w-full max-w-[1330px] mx-auto px-6 md:px-[40px] h-[72px] flex items-center justify-between gap-[24px]">
        {/* Brand Logo (Left) */}
        {/* <button
          type="button"
          onClick={() => scrollToSection('about')}
          className="inline-flex items-center gap-[10px] text-[#F0EFE0] hover:opacity-90 transition-opacity cursor-pointer shrink-0"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 6C11.5 6 15 9.8 15 15.5V26C9.8 25.2 6 20.8 6 15.2V6Z"
              fill="#F0EFE0"
            />
            <path
              d="M26 8C20.2 8 16.5 11.8 16.5 17.5V26C22 25.2 26 20.6 26 15V8Z"
              fill="#83D7EA"
            />
          </svg>
        </button> */}
          <span className="text-[22px] font-bold tracking-[-0.02em] text-[#F0EFE0]">
            Alfad Indrawan
          </span>

        {/* Desktop Nav Links (Center) */}
        <nav
          aria-label="Section navigation"
          className="hidden md:flex items-center gap-[32px]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`text-[15px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#83D7EA]'
                    : 'text-[#F0EFE0] hover:text-[#83D7EA]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </nav>

        {/* Right balance spacer on desktop / menu toggle on mobile */}
        <div className="hidden md:block w-[88px] shrink-0" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="md:hidden w-[40px] h-[40px] rounded-[8px] border border-[#83D7EA]/30 bg-[#4688BD]/30 text-[#F0EFE0] flex items-center justify-center cursor-pointer"
        >
          {mobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile section navigation"
          className="md:hidden border-t border-[#83D7EA]/20 bg-[#304B8E] px-6 py-4 flex flex-col gap-[12px]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`text-left py-1 text-[16px] font-medium transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#83D7EA]'
                    : 'text-[#F0EFE0] hover:text-[#83D7EA]'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </nav>
      )}
    </header>
  )
}

function HeroSection({ portraitSrc }: { portraitSrc: string }) {
  return (
    <section
      id="about"
      aria-label="Hero"
      className="relative w-full bg-[#304B8E] pt-[56px] pb-[90px] lg:pt-[80px] lg:pb-[110px] overflow-hidden scroll-mt-[72px]"
    >
      {/* Subtle palette-matched radial glow behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[140px] -left-[120px] w-[520px] h-[520px] rounded-full bg-[#83D7EA]/20 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[100px] left-[220px] w-[360px] h-[360px] rounded-full bg-[#4688BD]/30 blur-[120px]"
      />

      <div className="relative w-full max-w-[1330px] mx-auto px-6 md:px-[40px]">
        {/* Hero Content wrapper */}
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-between gap-[48px] lg:gap-0">
          {/* Left Column: Hero Description Block */}
          <div className="relative w-full lg:flex-1 max-w-[520px] flex flex-col justify-center items-start gap-[36px] lg:gap-[40px]">
            {/* Title Block */}
            <div className="hero-stagger-1 flex flex-col gap-[9px]">
              <h2 className="text-[24px] sm:text-[32px] font-medium leading-[1.3] text-[#F0EFE0]">
                HI, I AM <span className="text-[#83D7EA]">Alfad Indrawan</span>
              </h2>
              <h1 className="text-[48px] sm:text-[64px] lg:text-[80px] font-medium leading-[0.95] tracking-[-0.02em] text-[#F0EFE0]">
                A FullStack Developer
              </h1>
            </div>

            {/* Paragraph */}
            <p className="hero-stagger-2 text-[16px] sm:text-[18px] font-normal leading-[30px] text-[#F0EFE0]/85">
              I specialize in building websites. With several years of experience, 
              I am able to design, build, and deploy them.
            </p>
          </div>

          {/* Right Column: Image Group */}
          <div className="hero-stagger-4 relative w-full max-w-[540px] lg:max-w-none lg:w-[46%] h-[480px] sm:h-[580px] lg:h-[660px] overflow-hidden flex items-end justify-center">
            {/* Foreground portrait */}
            <img
              src={portraitSrc}
              alt="Portrait of Alfad Indrawan"
              className="relative z-[1] w-full h-full object-cover object-top rounded-t-[200px]"
            />

            {/* Bottom linear gradient fade into hero background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 z-[2] w-full h-[180px] sm:h-[240px] bg-gradient-to-t from-[#304B8E] via-[#304B8E]/70 to-transparent"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="w-full bg-[#304B8E] py-[72px] scroll-mt-[72px]">
      <div className="w-full max-w-[1330px] mx-auto px-6 md:px-[40px] flex flex-col gap-[20px]">
        <SectionHeader
          title="Contact"
          lightText
          icon={
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m22 2-7 20-4-9-9-4Z" />
              <path d="M22 2 11 13" />
            </svg>
          }
        />

{/* 
        <RevealBlock>
          <h3 className="text-[28px] font-medium leading-[1.4] text-[#F0EFE0]">
            Let’s Get in Touch!
          </h3>
        </RevealBlock>

*/}

        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-[16px]">
          {CONTACT_ITEMS.map((item, idx) => (
            <RevealBlock key={item.label} delayMs={idx * 70}>
              <div className="h-full bg-[#4688BD]/35 border border-[#83D7EA]/35 rounded-[12px] px-[20px] py-[16px] flex items-center gap-[14px]">
                <span className="text-[#83D7EA] shrink-0">{item.icon}</span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium leading-[1.6] text-[#83D7EA]">
                    {item.label}
                  </p>
                  <p className="text-[16px] font-medium leading-[1.6] text-[#F0EFE0] break-words">
                    {item.value}
                  </p>
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function LandingPage({
  portraitSrc = DEFAULT_PORTRAIT_SRC,
}: {
  portraitSrc?: string
}) {
  return (
    <div className="min-h-screen bg-[#304B8E] text-[#F0EFE0] flex flex-col font-['Space_Grotesk',sans-serif]">
      <NavbarHeader />
      <HeroSection portraitSrc={portraitSrc} />

      <main className="w-full flex flex-col flex-1">
        {/* Experience */}
        <section id="experience" className="w-full bg-[#F0EFE0] py-[72px] scroll-mt-[72px]">
          <div className="w-full max-w-[1330px] mx-auto px-6 md:px-[40px] flex flex-col gap-[20px]">
            <SectionHeader
              title="Experience"
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              }
            />
            <div className="flex flex-col gap-[12px]">
              {EXPERIENCES.map((item, idx) => (
                <TimelineCard
                  key={`${item.organization}-${item.period}`}
                  entry={item}
                  delayMs={idx * 70}
                  variant="cream-bg"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section id="education" className="w-full bg-[#83D7EA] py-[72px] scroll-mt-[72px]">
          <div className="w-full max-w-[1330px] mx-auto px-6 md:px-[40px] flex flex-col gap-[20px]">
            <SectionHeader
              title="Education"
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              }
            />
            <div className="flex flex-col gap-[12px]">
              {EDUCATIONS.map((item, idx) => (
                <TimelineCard
                  key={`${item.organization}-${item.period}`}
                  entry={item}
                  delayMs={idx * 70}
                  variant="sky-bg"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Stack */}
        <section id="stack" className="w-full bg-[#4688BD] py-[72px] scroll-mt-[72px]">
          <div className="w-full max-w-[1330px] mx-auto px-6 md:px-[40px] flex flex-col gap-[20px]">
            <SectionHeader
              title="Stack"
              lightText
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              }
            />
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[12px]">
              {STACK_ITEMS.map((item, idx) => (
                <StackCard
                  key={item.name}
                  item={item}
                  delayMs={(idx % 2) * 70}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section id="certifications" className="w-full bg-[#F0EFE0] py-[72px] scroll-mt-[72px]">
          <div className="w-full max-w-[1330px] mx-auto px-6 md:px-[40px] flex flex-col gap-[20px]">
            <SectionHeader
              title="Certifications"
              icon={
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                </svg>
              }
            />
            <div className="flex flex-col gap-[12px]">
              {CERTIFICATIONS.map((item, idx) => (
                <TimelineCard
                  key={`${item.title}-${item.period}`}
                  entry={item}
                  delayMs={idx * 70}
                  variant="cream-bg"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <ContactSection />
      </main>
    </div>
  )
}

// export default LandingPage
