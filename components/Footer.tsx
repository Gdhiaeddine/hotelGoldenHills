import { cormorant, raleway } from '@/app/font'
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

interface FooterProps {
  fromMenu?: boolean
  onClose?: () => void
}

const Footer = ({ fromMenu, onClose }: FooterProps) => {
  const footerImage = '/assets/hotelOutside.jpg'
  const navPages = [
    { name: 'Home', url: '/' },
    { name: 'About us', url: '/hotel' },
    { name: 'Rooms & Suites', url: '/accommodation' },
    { name: 'Wellness & Spa', url: '/wellness-spa' },
    { name: 'Gastronomy', url: '/gastro' },
    { name: 'Events', url: '/events' },
    { name: 'Contact', url: '/contact' },
  ]

  return (
    <footer
      className={`flex flex-col lg:flex-row w-full bg-[#0d0b08] text-white border-t border-[#C9A96E]/30 ${
        fromMenu ? 'min-h-screen' : 'min-h-[82vh]'
      }`}
    >
      {/* Left Panel — Atmospheric Editorial Navigation */}
      <div className="lg:w-[58%] relative flex flex-col justify-between px-8 sm:px-14 lg:px-20 py-14 sm:py-16 overflow-hidden">
        <Image
          src={footerImage}
          alt="Hotel Golden Hills exterior"
          fill
          priority
          className="object-cover object-center"
        />

        {/* Layered luxury gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-[#0d0b08]/90 pointer-events-none" />

        {/* Top eyebrow */}
        <div className="relative z-10 flex items-center gap-4 mb-10">
          <span className="h-px w-10 bg-[#C9A96E]" />
          <span
            className={`${raleway.className} text-xs uppercase tracking-[0.28em] text-[#e6c77c] font-semibold`}
          >
            Explore Golden Hills
          </span>
        </div>

        {/* Navigation links */}
        <nav className="relative z-10 flex flex-col divide-y divide-white/10 max-w-xl">
          {navPages.map((item, index) => (
            <Link
              href={item.url}
              key={item.url}
              onClick={fromMenu ? onClose : undefined}
              className="group flex items-center justify-between py-3.5 sm:py-4 transition-colors"
            >
              <div className="flex items-baseline gap-5">
                <span
                  className={`${raleway.className} text-xs tracking-[0.2em] text-[#C9A96E]/80 font-medium w-6`}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`${cormorant.className} text-3xl sm:text-4xl lg:text-[42px] font-medium tracking-wide text-white/95 transition-all duration-300 group-hover:text-[#e6c77c] group-hover:translate-x-2`}
                >
                  {item.name}
                </span>
              </div>
              <ArrowUpRight
                size={20}
                className="text-white/35 transition-all duration-300 group-hover:text-[#e6c77c] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
              />
            </Link>
          ))}
        </nav>

        {/* Subtle bottom note */}
        <div
          className={`${raleway.className} relative z-10 mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.2em] text-white/55`}
        >
          <span>Sétif, Algeria</span>
          <span className="hidden sm:inline text-[#C9A96E]/60">•</span>
          <span>Four-Star Sanctuary</span>
        </div>
      </div>

      {/* Right Panel — Brand, Concierge & Contact */}
      <div className="lg:w-[42%] bg-[#0d0b08] lg:border-l border-t lg:border-t-0 border-[#C9A96E]/25 flex flex-col justify-between px-8 sm:px-14 py-14 sm:py-16">
        {/* Brand Block */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-4">
          <Link href="/" onClick={fromMenu ? onClose : undefined}>
            <Image
              src="/assets/logo.png"
              height={150}
              width={150}
              alt="Hotel Golden Hills"
              className="brightness-0 invert opacity-95 hover:opacity-100 transition-opacity"
            />
          </Link>
          <div className="flex items-center gap-1.5 text-[#d4af37]">
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
            <Star size={13} fill="currentColor" />
          </div>
          <p
            className={`${raleway.className} text-sm sm:text-base text-stone-400 leading-relaxed max-w-sm`}
          >
            An oasis of refined comfort, thermal wellness, and timeless hospitality in the heart of Sétif.
          </p>
        </div>

        {/* Contact Details */}
        <div className="my-10 flex flex-col gap-5 border-y border-white/10 py-8">
          <div className="flex items-start gap-4">
            <span className="w-9 h-9 rounded-full bg-[#C9A96E]/12 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
              <MapPin size={16} />
            </span>
            <div className={raleway.className}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 font-semibold mb-1">
                Address
              </p>
              <p className="text-base text-stone-200 leading-snug">
                Rue Champs d&apos;Azur, Sétif, Algérie
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="w-9 h-9 rounded-full bg-[#C9A96E]/12 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
              <Phone size={16} />
            </span>
            <div className={`${raleway.className} flex flex-col gap-0.5`}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 font-semibold mb-1">
                Reservations &amp; Concierge
              </p>
              <a
                href="tel:+213770515359"
                className="text-base text-stone-200 hover:text-[#e6c77c] transition-colors w-fit"
              >
                +213 770 51 53 59
              </a>
              <a
                href="tel:+21330793030"
                className="text-base text-stone-200 hover:text-[#e6c77c] transition-colors w-fit"
              >
                +213 30 79 30 30
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="w-9 h-9 rounded-full bg-[#C9A96E]/12 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
              <Mail size={16} />
            </span>
            <div className={`${raleway.className} min-w-0`}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 font-semibold mb-1">
                Email
              </p>
              <a
                href="mailto:reservationgoldenhills@gmail.com"
                className="text-base text-stone-200 hover:text-[#e6c77c] transition-colors break-all"
              >
                reservationgoldenhills@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="w-9 h-9 rounded-full bg-[#C9A96E]/12 flex items-center justify-center text-[#d4af37] shrink-0 mt-0.5">
              <Clock size={16} />
            </span>
            <div className={raleway.className}>
              <p className="text-[11px] uppercase tracking-[0.2em] text-stone-500 font-semibold mb-1">
                Reception
              </p>
              <p className="text-base text-stone-200">Open 24 Hours · 7 Days a Week</p>
            </div>
          </div>
        </div>

        {/* Bottom CTA & Copyright */}
        <div className="flex flex-col gap-6 items-center lg:items-start">
          <Link
            href="/booking"
            onClick={fromMenu ? onClose : undefined}
            className={`${raleway.className} group inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-3.5 bg-[#C9A96E] hover:bg-[#b8924a] text-[#0d0b08] text-xs font-bold uppercase tracking-[0.22em] rounded-sm transition-colors duration-300`}
          >
            <span>Book Your Stay</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>

          <p className={`${raleway.className} text-xs text-stone-500 tracking-wide`}>
            © {new Date().getFullYear()} Hotel Golden Hills. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
