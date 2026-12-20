import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'
import defaultProjectAsset from '../assets/hero.png'
import './landing-page.css'

// Auto-import any image placed inside src/assets (including subfolders like src/assets/projects/)
const LOCAL_ASSET_IMAGES = import.meta.glob<string>(
  '../assets/**/*.{png,jpg,jpeg,webp,avif,svg}',
  { eager: true, import: 'default' }
)

function resolveAssetImage(fileName: string): string {
  const normalizedTarget = fileName.toLowerCase()
  const matchedEntry = Object.entries(LOCAL_ASSET_IMAGES).find(([path]) =>
    path.toLowerCase().endsWith(`/${normalizedTarget}`)
  )
  return matchedEntry ? matchedEntry[1] : defaultProjectAsset
}

// Default local portrait from public/picture/PasFoto.jpg (easy to swap here or via portraitSrc prop)
const DEFAULT_PORTRAIT_SRC = '/picture/PasFoto.jpg'
const SIGNATURE_URL =
  'https://framerusercontent.com/images/rfmXFPpL7IosW3LHQXStpXjt2kg.png?width=444&height=122'

const MAX_BRIEF_BYTES = 25 * 1024 * 1024

interface TimelineEntry {
  title: string
  organization: string
  period: string
  description: string
  icon?: ReactNode
}

export interface ProjectItem {
  title: string
  category: string
  pages: string
  href?: string
  image: string
}

interface StackItem {
  name: string
  role: string
  image: string
}

interface ContactCardItem {
  label: string
  value: string
  href: string
  external?: boolean
  icon: ReactNode
}

const PROJECTS: readonly ProjectItem[] = [
  {
    title: 'HelloBot',
    category: 'SaaS & Startup',
    pages: '8 Pages',
    href: 'https://hellobot.framer.website/',
    image: resolveAssetImage('hellobot.png'),
  },
  {
    title: 'Flexisoft',
    category: 'SaaS & Startup',
    pages: '6 Pages',
    href: 'https://flexisoft.framer.website/',
    image: resolveAssetImage('flexisoft.png'),
  },
  {
    title: 'Excludia',
    category: 'Digital Agency',
    pages: '8 Pages',
    href: 'https://excludia.framer.website/',
    image: resolveAssetImage('excludia.png'),
  },
  {
    title: 'CryptoraHub',
    category: 'Crypto & Web3',
    pages: '7 Pages',
    href: 'https://cryptorahub.framer.website/',
    image: resolveAssetImage('cryptorahub.png'),
  },
  {
    title: 'ResuMate',
    category: 'Resume',
    pages: '3 Pages',
    href: 'https://resume-cv.framer.website/',
    image: resolveAssetImage('resumate.png'),
  },
  {
    title: 'Veloria',
    category: 'Restaurant',
    pages: '7 Pages',
    href: 'https://veloriarestaurant.framer.website/',
    image: resolveAssetImage('veloria.png'),
  },
]

const EDUCATIONS: readonly TimelineEntry[] = [
  {
    title: 'UI/UX Certification',
    organization: 'Interaction Design Foundation',
    period: '2018 to 2019',
    description:
      'Gained hands-on experience in UX research, prototyping, wireframing, and usability testing, focusing on seamless, user-friendly digital experiences.',
  },
  {
    title: 'Bachelor of Design in Interaction Design',
    organization: 'National University of Singapore (NUS)',
    period: '2015 to 2017',
    description:
      'Completed a comprehensive program focused on designing user-centered digital products, integrating aesthetics and functionality through practical design principles.',
  },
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
      <rect width="36" height="36" rx="8" fill="#181818" />
      <path
        d="M11 13.5C11 11.567 12.567 10 14.5 10H23.5C24.328 10 25 10.672 25 11.5C25 12.328 24.328 13 23.5 13H15.5C14.672 13 14 13.672 14 14.5V21.5C14 22.328 14.672 23 15.5 23H23.5C24.328 23 25 23.672 25 24.5C25 25.328 24.328 26 23.5 26H14.5C12.567 26 11 24.433 11 22.5V13.5Z"
        fill="#F59E0B"
      />
      <path
        d="M18 16.25C18 15.56 18.56 15 19.25 15H24.25C24.94 15 25.5 15.56 25.5 16.25C25.5 16.94 24.94 17.5 24.25 17.5H19.25C18.56 17.5 18 16.94 18 16.25Z"
        fill="#FBBF24"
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
      <rect width="36" height="36" rx="8" fill="#181818" />
      <path
        d="M18 7.5L27 12.75V23.25L18 28.5L9 23.25V12.75L18 7.5Z"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M16 13.5L21 18L16 22.5"
        stroke="#FFFFFF"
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
      <rect width="36" height="36" rx="8" fill="#181818" />
      <rect x="15" y="9" width="6" height="6" rx="1" fill="#28E98C" />
      <rect x="9" y="15" width="6" height="6" rx="1" fill="#5EEAD4" />
      <rect x="21" y="15" width="6" height="6" rx="1" fill="#5EEAD4" />
      <rect x="15" y="21" width="6" height="6" rx="1" fill="#28E98C" />
    </svg>
  )
}

const EXPERIENCES: readonly TimelineEntry[] = [
  {
    title: 'Framer & UI/UX Designer',
    organization: 'Circlum Tech',
    period: '2023 to Present',
    icon: <CirclumLogo />,
    description:
      'Designing interactive prototypes with Framer, focusing on seamless user experiences and scalable solutions through user feedback and teamwork.',
  },
  {
    title: 'UI/UX Designer',
    organization: 'CoreOS',
    period: '2021 to 2023',
    icon: <CoreOsLogo />,
    description:
      'Created intuitive web and mobile designs, conducted user research, and collaborated with developers to ensure consistent, functional design delivery.',
  },
  {
    title: 'Graphic Designer',
    organization: 'Pixel Square',
    period: '2020 to 2021',
    icon: <PixelSquareLogo />,
    description:
      'Designed marketing assets, UI components, and brand visuals, enhancing digital campaigns and visual identity through creative collaboration.',
  },
]

const CONTACT_ITEMS: readonly ContactCardItem[] = [
  {
    label: 'Contact No',
    value: '+1 (310) 555-0142',
    href: 'tel:+13105550142',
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
    value: 'JOHN@WEBSITE.COM',
    href: 'mailto:john@website.com',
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
    value: 'Beverly Hills, Los Angeles, CA, USA',
    href: 'https://maps.google.com/?q=Beverly+Hills,+Los+Angeles,+CA,+USA',
    external: true,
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

function SectionHeader({ icon, title }: { icon: ReactNode; title: string }) {
  return (
    <RevealBlock>
      <div className="flex items-center gap-[10px]">
        <span className="text-white shrink-0">{icon}</span>
        <h2 className="text-[24px] font-medium leading-[1.4] text-white">
          {title}
        </h2>
      </div>
    </RevealBlock>
  )
}

function TimelineCard({
  entry,
  delayMs = 0,
}: {
  entry: TimelineEntry
  delayMs?: number
}) {
  return (
    <RevealBlock delayMs={delayMs}>
      <article className="w-full bg-[#101010] border border-[#303030] rounded-[12px] p-[24px]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[12px]">
          <div className="flex items-center gap-[14px]">
            {entry.icon}
            <div>
              <h3 className="text-[20px] font-medium leading-[1.4] text-white">
                {entry.title}
              </h3>
              <p className="text-[14px] font-medium leading-[1.6] text-[#C2C2C2]">
                {entry.organization}
              </p>
            </div>
          </div>
          <span className="self-start sm:self-center shrink-0 bg-[#1F1F1F] border border-[#303030] rounded-[4px] px-[12px] py-[4px] text-[14px] font-medium leading-[1.6] text-[#C2C2C2]">
            {entry.period}
          </span>
        </div>
        <hr className="my-[16px] border-0 border-t border-[#303030]" />
        <p className="text-[16px] font-medium leading-[1.6] text-[#C2C2C2]">
          {entry.description}
        </p>
      </article>
    </RevealBlock>
  )
}

function ProjectCard({
  project,
  delayMs = 0,
}: {
  project: ProjectItem
  delayMs?: number
}) {
  const cardContent = (
    <>
      <div className="overflow-hidden rounded-[8px] aspect-[4/3] bg-[#161616]">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="mt-[16px] flex items-center justify-between gap-[12px]">
        <div className="min-w-0">
          <h3 className="text-[24px] font-medium leading-[1.4] text-white truncate">
            {project.title}
          </h3>
          <p className="text-[14px] font-medium leading-[1.6] text-[#C2C2C2] flex items-center gap-[8px]">
            <span>{project.category}</span>
            <span className="text-[#666666]" aria-hidden="true">
              •
            </span>
            <span>{project.pages}</span>
          </p>
        </div>
        <span
          aria-hidden="true"
          className="w-[40px] h-[40px] rounded-full border border-[#282828] bg-[#161616] flex items-center justify-center shrink-0 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17 17 7" />
            <path d="M7 7h10v10" />
          </svg>
        </span>
      </div>
    </>
  )

  const cardClasses =
    'group block bg-[#101010] border border-white/10 rounded-[12px] p-[20px] transition-colors hover:border-white/25'

  return (
    <RevealBlock delayMs={delayMs}>
      {project.href ? (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className={cardClasses}
        >
          {cardContent}
        </a>
      ) : (
        <div className={cardClasses}>{cardContent}</div>
      )}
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
      <div className="bg-[#101010] border border-[#272727] rounded-[12px] px-[20px] py-[16px] flex items-center gap-[16px]">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          className="w-[48px] h-[48px] rounded-[8px] border border-white/10 object-cover shrink-0"
        />
        <div className="min-w-0">
          <h3 className="text-[20px] font-medium leading-[1.4] text-white truncate">
            {item.name}
          </h3>
          <p className="text-[14px] font-medium leading-[1.6] text-[#C2C2C2] truncate">
            {item.role}
          </p>
        </div>
      </div>
    </RevealBlock>
  )
}

function handleDownloadCv() {
  const resumeText = [
    'JOHN ANDERSON',
    'Framer Designer | UI/UX Designer | Graphic Designer',
    'Los Angeles, CA, USA | john@website.com | +1 (310) 555-0142',
    '',
    'ABOUT',
    'I specialize in creating clean, user-friendly digital experiences by blending creativity with functionality.',
    '',
    'EXPERIENCE',
    '- Framer & UI/UX Designer at Circlum Tech (2023 to Present)',
    '- UI/UX Designer at CoreOS (2021 to 2023)',
    '- Graphic Designer at Pixel Square (2020 to 2021)',
    '',
    'EDUCATION',
    '- UI/UX Certification, Interaction Design Foundation (2018 to 2019)',
    '- Bachelor of Design in Interaction Design, National University of Singapore (NUS) (2015 to 2017)',
    '',
    'CERTIFICATIONS',
    '- Introduction to Web Accessibility, W3Cx on edX (2023)',
    '- Google UX Design Professional Certificate, Google on Coursera (2022)',
    '- Adobe Certified Professional, Graphic Design & Illustration Using Adobe Illustrator (2021)',
  ].join('\n')

  const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'John-Anderson-CV.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

function HeroSection({ portraitSrc }: { portraitSrc: string }) {
  const [videoOpen, setVideoOpen] = useState(false)

  useEffect(() => {
    if (!videoOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVideoOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [videoOpen])

  return (
    <section
      id="about"
      aria-label="Hero"
      className="relative w-full max-w-[1706px] mx-auto pt-[80px] pb-[90px] lg:pt-[110px] lg:pb-[110px] overflow-hidden"
    >
      {/* Subtle theme-matched green radial blush behind hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[140px] -left-[120px] w-[520px] h-[520px] rounded-full bg-[#28E98C]/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[100px] left-[220px] w-[360px] h-[360px] rounded-full bg-[#28E98C]/8 blur-[120px]"
      />

      <div className="relative w-full max-w-[1330px] mx-auto px-6 md:px-[40px]">
        {/* Hero Content wrapper */}
        <div className="relative w-full flex flex-col lg:flex-row items-center justify-between gap-[48px] lg:gap-0">
          {/* Left Column: Hero Description Block */}
          <div className="relative w-full lg:flex-1 max-w-[520px] flex flex-col justify-center items-start gap-[36px] lg:gap-[40px]">
            {/* Decorative 6-pointed hollow asterisk */}
            <svg
              width="48"
              height="48"
              viewBox="0 0 68 68"
              fill="none"
              aria-hidden="true"
              className="hero-star-loop pointer-events-none absolute -top-[22px] right-[8px] sm:right-[42px] w-[42px] h-[42px] sm:w-[50px] sm:h-[50px] text-[#28E98C] z-[1]"
            >
              <path
                d="M34 6L39.5 24.5L58.2 20L45 34L58.2 48L39.5 43.5L34 62L28.5 43.5L9.8 48L23 34L9.8 20L28.5 24.5L34 6Z"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
            </svg>

            {/* Title Block */}
            <div className="hero-stagger-1 flex flex-col gap-[9px]">
              <h2 className="text-[24px] sm:text-[32px] font-medium leading-[1.3] text-white">
                HI, I AM <span className="text-[#28E98C]">Alfad Indrawan</span>
              </h2>
              <h1 className="text-[48px] sm:text-[64px] lg:text-[80px] font-medium leading-[0.95] tracking-[-0.02em] text-white">
                A FullStack Developer
              </h1>
            </div>

            {/* Paragraph */}
            <p className="hero-stagger-2 text-[16px] sm:text-[18px] font-normal leading-[30px] text-[#C2C2C2]">
              I specialize in creating clean, user-friendly digital experiences
              by blending creativity with functionality. Focusing on interactive
              design, I craft interfaces that look great and feel effortless.
            </p>

            {/* Button Group */}
            <div className="hero-stagger-3 flex flex-wrap items-center gap-[24px] sm:gap-[40px]">
              <button
                type="button"
                onClick={handleDownloadCv}
                className="h-[56px] px-[32px] rounded-full bg-[#28E98C] hover:bg-[#42FFA4] text-black text-[15px] font-medium inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                Download CV
              </button>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="group inline-flex items-center gap-[14px] text-white text-[16px] font-medium cursor-pointer"
              >
                <span className="w-[56px] h-[56px] rounded-full border border-[#28E98C]/45 bg-[#28E98C]/15 group-hover:bg-[#28E98C] flex items-center justify-center text-[#28E98C] group-hover:text-black transition-colors">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="translate-x-[1px]"
                  >
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                </span>
                <span className="group-hover:text-[#28E98C] transition-colors">
                  Watch Video
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Image Group */}
          <div className="hero-stagger-4 relative w-full max-w-[480px] lg:max-w-none lg:w-[41%] h-[440px] sm:h-[540px] lg:h-[619.5px] overflow-hidden flex items-end justify-center">
            {/* Arch-shaped green outline frame behind portrait */}
            <svg
              viewBox="0 0 420 560"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-[92%] h-[94%] text-[#28E98C]"
            >
              <path
                d="M210 18C105.066 18 20 103.066 20 208V542H400V208C400 103.066 314.934 18 210 18Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeOpacity="0.65"
              />
              <path
                d="M210 42C118.321 42 44 116.321 44 208V542H376V208C376 116.321 301.679 42 210 42Z"
                stroke="currentColor"
                strokeWidth="1"
                strokeOpacity="0.25"
              />
            </svg>

            {/* Foreground grayscale portrait */}
            <img
              src={portraitSrc}
              alt="Portrait of John Anderson"
              className="relative z-[1] w-[84%] h-[90%] object-cover object-top rounded-t-[200px] grayscale contrast-110"
            />

            {/* Bottom linear gradient fade into page background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 z-[2] w-full h-[220px] sm:h-[300px] bg-gradient-to-t from-[#000000] via-[#000000]/75 to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Video Intro Modal */}
      {videoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Introduction Video"
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[680px] bg-[#101010] border border-[#303030] rounded-[16px] p-[24px] flex flex-col gap-[16px]"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] font-medium text-white">
                John Anderson — Intro Reel
              </h3>
              <button
                type="button"
                onClick={() => setVideoOpen(false)}
                aria-label="Close video modal"
                className="w-[36px] h-[36px] rounded-[8px] bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#303030] text-white flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="aspect-video w-full rounded-[12px] bg-[#080808] border border-[#303030] flex flex-col items-center justify-center text-center p-6 gap-3">
              <span className="w-[56px] h-[56px] rounded-full bg-[#28E98C]/15 border border-[#28E98C]/40 flex items-center justify-center text-[#28E98C]">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </span>
              <p className="text-[16px] font-medium text-white">
                Showreel &amp; Interactive Design Walkthrough
              </p>
              <p className="text-[14px] text-[#C2C2C2] max-w-[420px]">
                Add your YouTube, Vimeo, or MP4 embed URL here to showcase your
                personal introduction video.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function ContactSection() {
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [briefFileName, setBriefFileName] = useState<string | null>(null)
  const [fileError, setFileError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'sent'>(
    'idle'
  )

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) {
      setBriefFileName(null)
      setFileError(null)
      return
    }
    if (file.size > MAX_BRIEF_BYTES) {
      setBriefFileName(null)
      setFileError('File exceeds 25 MB limit.')
      event.target.value = ''
      return
    }
    setFileError(null)
    setBriefFileName(file.name)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!fullName.trim() || !email.trim() || !message.trim()) {
      setFormError('Please fill in your name, email, and message.')
      return
    }
    setFormError(null)
    setSubmitState('submitting')

    window.setTimeout(() => {
      setSubmitState('sent')
      setFullName('')
      setEmail('')
      setPhone('')
      setMessage('')
      setBriefFileName(null)
    }, 600)
  }

  const inputClasses =
    'w-full bg-[#101010] border border-[#303030] rounded-[8px] py-[14px] pl-[44px] pr-[16px] text-[15px] font-medium text-white placeholder:text-[#666666] focus:outline-none focus:border-[#28E98C] transition-colors'

  return (
    <section id="contact" className="w-full flex flex-col gap-[20px]">
      <SectionHeader
        title="Contact"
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

      <RevealBlock>
        <h3 className="text-[28px] font-medium leading-[1.4] text-white">
          Let’s Get in Touch!
        </h3>
      </RevealBlock>

      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-[30px] items-start">
        <div className="flex flex-col gap-[12px]">
          {CONTACT_ITEMS.map((item, idx) => (
            <RevealBlock key={item.label} delayMs={idx * 70}>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="bg-[#101010] border border-[#303030] rounded-[12px] px-[20px] py-[16px] flex items-center gap-[14px] transition-colors hover:border-white/25"
              >
                <span className="text-[#28E98C] shrink-0">{item.icon}</span>
                <div className="min-w-0">
                  <p className="text-[14px] font-medium leading-[1.6] text-[#C2C2C2]">
                    {item.label}
                  </p>
                  <p className="text-[16px] font-medium leading-[1.6] text-white break-words">
                    {item.value}
                  </p>
                </div>
              </a>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock delayMs={100}>
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-[12px]">
            <div className="relative">
              <span
                className="pointer-events-none absolute left-[16px] top-1/2 -translate-y-1/2 text-[#999999]"
                aria-hidden="true"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M20 21a8 8 0 0 0-16 0" />
                </svg>
              </span>
              <input
                type="text"
                name="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name"
                aria-label="Full Name"
                className={inputClasses}
              />
            </div>

            <div className="relative">
              <span
                className="pointer-events-none absolute left-[16px] top-1/2 -translate-y-1/2 text-[#999999]"
                aria-hidden="true"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                aria-label="Email"
                className={inputClasses}
              />
            </div>

            <div className="relative">
              <span
                className="pointer-events-none absolute left-[16px] top-1/2 -translate-y-1/2 text-[#999999]"
                aria-hidden="true"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <input
                type="tel"
                name="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                aria-label="Phone Number"
                className={inputClasses}
              />
            </div>

            <label
              className={`bg-[#101010] border rounded-[8px] p-[16px] flex items-center gap-[14px] cursor-pointer transition-colors hover:border-white/25 ${
                fileError ? 'border-[#FF2244]' : 'border-[#303030]'
              }`}
            >
              <input
                type="file"
                className="sr-only"
                onChange={handleFileChange}
              />
              <span className="w-[40px] h-[40px] rounded-full bg-[#1F1F1F] border border-[#303030] flex items-center justify-center shrink-0 text-[#28E98C]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <path d="M12 18v-6" />
                  <path d="m9 15 3-3 3 3" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[14px] font-medium leading-[1.5] text-[#C2C2C2] truncate">
                  {briefFileName ?? 'Upload your brief'}
                </p>
                <p
                  className={`text-[13px] font-medium leading-[1.5] ${
                    fileError ? 'text-[#FF2244]' : 'text-[#666666]'
                  }`}
                >
                  {fileError ?? 'Max 25 MB'}
                </p>
              </div>
            </label>

            <textarea
              name="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
              aria-label="Message"
              rows={4}
              className="w-full min-h-[120px] bg-[#101010] border border-[#303030] rounded-[8px] px-[16px] py-[14px] text-[15px] font-medium text-white placeholder:text-[#666666] focus:outline-none focus:border-[#28E98C] transition-colors resize-y"
            />

            {formError && (
              <p
                role="alert"
                className="rounded-[8px] bg-[#FF2244]/15 border border-[#FF2244] px-[14px] py-[10px] text-[14px] font-medium text-[#FF2244]"
              >
                {formError}
              </p>
            )}

            {submitState === 'sent' && !formError && (
              <p
                role="status"
                className="rounded-[8px] bg-[#28E98C]/15 border border-[#28E98C] px-[14px] py-[10px] text-[14px] font-medium text-[#28E98C]"
              >
                Message sent! Thank you for reaching out.
              </p>
            )}

            <button
              type="submit"
              disabled={submitState === 'submitting'}
              className="w-full h-[46px] rounded-[8px] bg-[#28E98C] hover:bg-[#42FFA4] disabled:opacity-75 text-black text-[15px] font-medium inline-flex items-center justify-center gap-[8px] transition-colors cursor-pointer"
            >
              {submitState === 'submitting' ? (
                <>
                  <span
                    className="w-[16px] h-[16px] rounded-full border-2 border-[#44CCFF] border-t-transparent animate-spin"
                    aria-hidden="true"
                  />
                  <span>Sending...</span>
                </>
              ) : (
                'Send Message'
              )}
            </button>
          </form>
        </RevealBlock>
      </div>
    </section>
  )
}

function Footer({ portraitSrc }: { portraitSrc: string }) {
  return (
    <footer className="w-full bg-[#101010] border-t border-[#272727]">
      <div className="w-full max-w-[1330px] mx-auto px-6 md:px-[40px] py-[20px] min-h-[80.5px] flex flex-col sm:flex-row items-center justify-between gap-[16px]">
        <div className="flex items-center gap-[8px] text-[14px] font-medium leading-[1.6]">
          <span className="text-[#C2C2C2]">Built in</span>
          <a
            href="https://framer.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[6px] text-white hover:text-[#28E98C] transition-colors"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 21"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M0 0h14v7H7L0 0Zm0 7h7l7 7H0V7Zm0 7h7v7l-7-7Z" />
            </svg>
            <span>Framer</span>
          </a>
        </div>

        <div className="flex items-center gap-[12px]">
          <img
            src={portraitSrc}
            alt="John Anderson"
            className="w-[36px] h-[36px] rounded-full object-cover border border-white/10"
          />
          <img
            src={SIGNATURE_URL}
            alt="John Anderson signature"
            className="h-[32px] w-auto object-contain"
          />
        </div>

        <div className="flex items-center gap-[6px] text-[14px] font-medium leading-[1.6]">
          <span className="text-[#C2C2C2]">Created by</span>
          <a
            href="https://www.framergeeks.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-[#28E98C] transition-colors"
          >
            FramerGeeks
          </a>
        </div>
      </div>
    </footer>
  )
}

export function LandingPage({
  portraitSrc = DEFAULT_PORTRAIT_SRC,
  projects = PROJECTS,
}: {
  portraitSrc?: string
  projects?: readonly ProjectItem[]
}) {
  const [showAllProjects, setShowAllProjects] = useState(false)
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 4)

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col font-['Space_Grotesk',sans-serif]">
      <HeroSection portraitSrc={portraitSrc} />

      <main className="w-full max-w-[1330px] mx-auto px-6 md:px-[40px] pb-[80px] flex flex-col items-start gap-[80px] flex-1">
        {/* Experience */}
          <section className="w-full flex flex-col gap-[20px]">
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
                />
              ))}
            </div>
          </section>

          {/* Section 3: Projects */}
          <section className="w-full flex flex-col gap-[20px]">
            <SectionHeader
              title="Projects"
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
                  <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                  <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                  <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                  <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                </svg>
              }
            />
            <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-[16px]">
              {visibleProjects.map((project, idx) => (
                <ProjectCard
                  key={project.title}
                  project={project}
                  delayMs={(idx % 2) * 80}
                />
              ))}
            </div>
            {!showAllProjects && projects.length > 4 && (
              <div className="mt-[4px] flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAllProjects(true)}
                  className="bg-[#1F1F1F] hover:bg-[#2A2A2A] border border-[#303030] rounded-[8px] px-[20px] py-[10px] text-[14px] font-medium text-white transition-colors cursor-pointer"
                >
                  Load More
                </button>
              </div>
            )}
          </section>

          {/* Section 4: Education */}
          <section className="w-full flex flex-col gap-[20px]">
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
                />
              ))}
            </div>
          </section>

          {/* Section 5: Stack */}
          <section className="w-full flex flex-col gap-[20px]">
            <SectionHeader
              title="Stack"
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
          </section>

          {/* Section 6: Certifications */}
          <section className="w-full flex flex-col gap-[20px]">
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
                />
              ))}
            </div>
          </section>

          {/* Section 7: Contact */}
          <ContactSection />
      </main>

      <Footer portraitSrc={portraitSrc} />
    </div>
  )
}

export default LandingPage
