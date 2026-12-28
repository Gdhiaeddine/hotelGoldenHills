'use client'

import { cormorant, raleway } from '@/app/font'
import { ArrowUpRight, ChevronDown, Clock, Mail, MapPin, Menu, Phone, Star, X } from 'lucide-react'
import { gsap } from 'gsap'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'

interface MenuActionProps {
  onClick?: () => void
}

interface NavItem {
  name: string
  url: string
  subPages?: { name: string; url: string }[]
}

const navPages: NavItem[] = [
  { name: 'Home', url: '/' },
  { name: 'About us', url: '/hotel' },
  {
    name: 'Rooms & Suites',
    url: '/accommodation',
    subPages: [
      { name: 'Rooms', url: '/accommodation/rooms' },
      { name: 'Suites', url: '/accommodation/suites' },
    ],
  },
  { name: 'Wellness & Spa', url: '/wellness-spa' },
  {
    name: 'Gastronomy',
    url: '/gastro',
    subPages: [
      { name: 'Restaurant', url: '/gastro/restaurant' },
      { name: 'Cafeteria', url: '/gastro/cafeteria' },
    ],
  },
  { name: 'Events', url: '/events' },
  { name: 'Contact', url: '/contact' },
]

const MenuAction = ({ onClick }: MenuActionProps) => {
  const [visible, setVisible] = useState(true)
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState(false)
  const [hoveredUrl, setHoveredUrl] = useState<string | null>(null)

  const lastScrollY = useRef(0)
  const overlayRef = useRef<HTMLDivElement>(null)

  // Navbar scroll behavior
  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY
      setVisible(current < lastScrollY.current || current < 20)
      setScrolled(current > 20)
      lastScrollY.current = current
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Disable background scroll & allow Escape to close
  useEffect(() => {
    document.body.style.overflow = openMenu ? 'hidden' : 'auto'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openMenu) {
        setOpenMenu(false)
      }
    }

    if (openMenu) {
      window.addEventListener('keydown', onKeyDown)
    }

    return () => {
      document.body.style.overflow = 'auto'
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [openMenu])

  // Smooth GSAP entrance when menu opens
  useEffect(() => {
    if (!openMenu || !overlayRef.current) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      const bg = overlayRef.current?.querySelector('.menu-bg')
      const topBar = overlayRef.current?.querySelector('.menu-topbar')
      const links = overlayRef.current?.querySelectorAll('.menu-link') ?? []
      const sideCard = overlayRef.current?.querySelector('.menu-side-card')

      if (prefersReduced) {
        gsap.set([bg, topBar, ...Array.from(links), sideCard].filter(Boolean), {
          opacity: 1,
          clearProps: 'transform',
        })
        return
      }

      gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: 'power2.out' })

      if (bg) {
        gsap.fromTo(bg, { scale: 1.08 }, { scale: 1, duration: 1.1, ease: 'power2.out' })
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      if (topBar) {
        tl.fromTo(topBar, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.08)
      }
      if (links.length) {
        tl.fromTo(
          links,
          { x: -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.55, stagger: 0.055 },
          0.14
        )
      }
      if (sideCard) {
        tl.fromTo(
          sideCard,
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65 },
          0.25
        )
      }
    }, overlayRef)

    return () => ctx.revert()
  }, [openMenu])

  const handleOpen = () => {
    setOpenMenu(true)
    onClick?.()
  }

  return (
    <>
      {/* FLOATING MENU BUTTON */}
      <nav
        className={`headerNav fixed top-4 left-4 sm:left-8 z-50 transition-all duration-500 ${
          visible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'
        }`}
      >
        <button
          type="button"
          onClick={handleOpen}
          className={`${raleway.className} group flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] border transition-all duration-300 cursor-pointer ${
            scrolled
              ? 'bg-[#0d0b08]/90 backdrop-blur-md border-[#C9A96E]/50 text-white shadow-lg hover:border-[#C9A96E] hover:text-[#e6c77c]'
              : 'bg-black/25 backdrop-blur-sm border-white/30 text-white hover:border-[#C9A96E] hover:text-[#e6c77c]'
          }`}
        >
          <Menu size={14} className="text-[#e6c77c]" />
          <span>Menu</span>
        </button>
      </nav>

      {/* FULLSCREEN LUXURY MENU */}
      {openMenu && (
        <div
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          onClick={() => setOpenMenu(false)}
          className="fixed inset-0 z-[60] bg-[#0d0b08] overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden"
          >
            {/* Background Image */}
            <div className="menu-bg absolute inset-0 pointer-events-none">
              <Image
                src="/assets/hotelOutside.jpg"
                alt="Hotel Golden Hills exterior"
                fill
                priority
                className="object-cover object-center"
              />
            </div>

            {/* Layered dark luxury vignette */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/88 via-black/78 to-[#0d0b08]/95 pointer-events-none" />

            {/* Top Bar */}
            <div className="menu-topbar relative z-20 flex items-center justify-between px-6 sm:px-12 lg:px-16 py-6 border-b border-white/10">
              <Link
                href="/"
                onClick={() => setOpenMenu(false)}
                className="flex items-center gap-4"
              >
                <Image
                  src="/assets/logo.png"
                  height={95}
                  width={95}
                  alt="Hotel Golden Hills"
                  className="brightness-0 invert opacity-95 hover:opacity-100 transition-opacity"
                />
                <div className="hidden sm:flex items-center gap-1 text-[#d4af37]">
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setOpenMenu(false)}
                className={`${raleway.className} group flex items-center gap-2.5 rounded-full px-5 py-2.5 border border-white/30 bg-black/30 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-[0.2em] hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0d0b08] transition-all duration-300 cursor-pointer`}
              >
                <span>Close</span>
                <X size={15} />
              </button>
            </div>

            {/* Main Content Split */}
            <div className="relative z-20 flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-10 sm:py-14 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-12">
              {/* Left — Numbered Editorial Navigation */}
              <div className="flex-1 max-w-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <span className="h-px w-10 bg-[#C9A96E]" />
                  <span
                    className={`${raleway.className} text-xs uppercase tracking-[0.28em] text-[#e6c77c] font-semibold`}
                  >
                    Explore Golden Hills
                  </span>
                </div>

                <nav className="flex flex-col divide-y divide-white/10">
                  {navPages.map((item, index) => {
                    const hasSub = Boolean(item.subPages?.length)
                    const isExpanded = hoveredUrl === item.url

                    return (
                      <div
                        key={item.url}
                        className="menu-link"
                        onMouseEnter={() => hasSub && setHoveredUrl(item.url)}
                        onMouseLeave={() => hasSub && setHoveredUrl(null)}
                      >
                        <Link
                          href={item.url}
                          onClick={() => setOpenMenu(false)}
                          className="group flex items-center justify-between py-3 sm:py-4 transition-colors"
                        >
                          <div className="flex items-baseline gap-5">
                            <span
                              className={`${raleway.className} text-xs tracking-[0.2em] text-[#C9A96E]/80 font-medium w-6`}
                            >
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`${cormorant.className} text-3xl sm:text-5xl font-medium tracking-wide transition-all duration-300 group-hover:text-[#e6c77c] group-hover:translate-x-2 ${
                                isExpanded ? 'text-[#e6c77c] translate-x-2' : 'text-white/95'
                              }`}
                            >
                              {item.name}
                            </span>
                          </div>
                          {hasSub ? (
                            <ChevronDown
                              size={20}
                              className={`shrink-0 transition-all duration-300 ${
                                isExpanded
                                  ? 'rotate-180 text-[#e6c77c]'
                                  : 'text-white/45 group-hover:text-[#e6c77c]'
                              }`}
                            />
                          ) : (
                            <ArrowUpRight
                              size={20}
                              className="text-white/35 transition-all duration-300 group-hover:text-[#e6c77c] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                            />
                          )}
                        </Link>

                        {hasSub && item.subPages && (
                          <div
                            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                              isExpanded
                                ? 'grid-rows-[1fr] opacity-100'
                                : 'grid-rows-[0fr] opacity-0'
                            }`}
                          >
                            <div className="overflow-hidden">
                              <div className="ml-11 mb-4 border-l border-[#C9A96E]/45 pl-5 flex flex-col gap-2.5 pt-1">
                                {item.subPages.map((sub) => (
                                  <Link
                                    key={sub.url}
                                    href={sub.url}
                                    onClick={() => setOpenMenu(false)}
                                    className={`${raleway.className} group/sub flex items-center justify-between py-1 text-sm sm:text-base uppercase tracking-[0.18em] text-stone-300 hover:text-[#e6c77c] transition-colors`}
                                  >
                                    <span className="transition-transform duration-300 group-hover/sub:translate-x-1">
                                      {sub.name}
                                    </span>
                                    <ArrowUpRight
                                      size={15}
                                      className="text-white/25 group-hover/sub:text-[#e6c77c] transition-colors"
                                    />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </nav>
              </div>

              {/* Right — Concierge & Quick Booking Card (matching site framed white-and-gold card style) */}
              <div className="menu-side-card w-full lg:w-[400px] bg-white/95 backdrop-blur-sm p-3 sm:p-4 shadow-2xl">
                <div className="border border-[#C9A96E]/60 px-6 sm:px-8 py-8 sm:py-9 flex flex-col gap-6">
                  <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-1.5">
                    <span
                      className={`${raleway.className} text-xs uppercase tracking-[0.26em] text-[#a8823c] font-semibold`}
                    >
                      Concierge
                    </span>
                    <h2 className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-stone-900`}>
                      Plan Your Stay
                    </h2>
                    <div className="w-12 h-px bg-[#C9A96E] mt-1" />
                  </div>

                  <div className="flex flex-col gap-4 border-y border-stone-200 py-6">
                    <div className="flex items-start gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-[#a8823c] shrink-0 mt-0.5">
                        <MapPin size={15} />
                      </span>
                      <p className={`${raleway.className} text-sm sm:text-base text-stone-700 leading-relaxed`}>
                        Rue Champs d&apos;Azur, Sétif, Algérie
                      </p>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-[#a8823c] shrink-0 mt-0.5">
                        <Phone size={15} />
                      </span>
                      <div className={`${raleway.className} flex flex-col gap-0.5 text-sm sm:text-base text-stone-700`}>
                        <a href="tel:+213770515359" className="hover:text-[#a8823c] transition-colors w-fit">
                          +213 770 51 53 59
                        </a>
                        <a href="tel:+21330793030" className="hover:text-[#a8823c] transition-colors w-fit">
                          +213 30 79 30 30
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-[#a8823c] shrink-0 mt-0.5">
                        <Mail size={15} />
                      </span>
                      <a
                        href="mailto:reservationgoldenhills@gmail.com"
                        className={`${raleway.className} text-sm sm:text-base text-stone-700 hover:text-[#a8823c] transition-colors break-all`}
                      >
                        reservationgoldenhills@gmail.com
                      </a>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <span className="w-8 h-8 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-[#a8823c] shrink-0 mt-0.5">
                        <Clock size={15} />
                      </span>
                      <p className={`${raleway.className} text-sm sm:text-base text-stone-700`}>
                        Open 24 Hours · 7 Days a Week
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/booking"
                    onClick={() => setOpenMenu(false)}
                    className={`${raleway.className} group relative inline-flex items-center justify-center gap-3 w-full overflow-hidden rounded-full border border-[#1a1612] bg-transparent px-7 py-3.5 text-xs font-bold uppercase tracking-[0.22em] text-[#1a1612] transition-all duration-400 hover:border-[#C9A96E] hover:text-[#0d0b08] hover:shadow-[0_12px_30px_rgba(201,169,110,0.28)] cursor-pointer`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 origin-left scale-x-0 bg-[#C9A96E] transition-transform duration-400 ease-out group-hover:scale-x-100"
                    />
                    <span className="relative z-10">Book Your Stay</span>
                    <ArrowUpRight
                      size={15}
                      className="relative z-10 text-[#a8823c] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0d0b08]"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Strip */}
            <div
              className={`${raleway.className} relative z-20 px-6 sm:px-12 lg:px-16 py-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.2em] text-white/45`}
            >
              <span>Golden Hills Hotel &amp; Spa</span>
              <span>Sétif, Algeria</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default MenuAction
