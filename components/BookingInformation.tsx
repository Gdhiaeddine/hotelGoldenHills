'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, raleway } from '@/app/font'
import { Calendar, Clock, Mail, Phone } from 'lucide-react'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const contactRows = [
    {
        icon: Phone,
        label: 'Mobile',
        value: '+213 770 51 53 59',
        href: 'tel:+213770515359',
        action: 'Call',
    },
    {
        icon: Phone,
        label: 'Phone',
        value: '+213 30 79 30 30',
        href: 'tel:+21330793030',
        action: 'Call',
    },
    {
        icon: Mail,
        label: 'Email',
        value: 'reservationgoldenhills@gmail.com',
        href: 'mailto:reservationgoldenhills@gmail.com',
        action: 'Write',
    },
]

const BookingInformation = () => {
    const sectionRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const card = sectionRef.current?.querySelector('.bi-card')
            const rows = sectionRef.current?.querySelectorAll('.bi-row') ?? []

            if (prefersReduced) {
                gsap.set([card, ...Array.from(rows)].filter(Boolean), {
                    opacity: 1,
                    clearProps: 'transform',
                })
                return
            }

            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 78%',
                    toggleActions: 'play none none none',
                },
            })

            if (card) {
                tl.fromTo(card, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85 })
            }
            if (rows.length) {
                tl.fromTo(
                    rows,
                    { y: 18, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 },
                    '-=0.45'
                )
            }
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id="contactInformation"
            ref={sectionRef}
            className="w-full py-16 sm:py-24 px-4 sm:px-6 flex justify-center items-center"
        >
            <div className="bi-card w-full max-w-4xl bg-white border border-[#C9A96E]/50 shadow-xl p-6 sm:p-12" style={{ opacity: 0 }}>
                <div className="text-center mb-8 flex flex-col items-center gap-3">
                    <span
                        className={`${raleway.className} text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}
                    >
                        Direct Assistance
                    </span>
                    <h2 className={`${cormorant.className} font-semibold text-3xl sm:text-5xl text-stone-900`}>
                        Accommodation booking and information
                    </h2>
                    <div className="w-16 h-px bg-[#C9A96E] mt-1" />
                </div>

                {/* Availability Bar */}
                <div className="bg-[#faf8f4] border border-stone-200 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 mb-6">
                    <div className="flex items-center gap-3 text-stone-800">
                        <Clock size={18} className="text-[#a8823c]" />
                        <span className={`${cormorant.className} font-semibold text-2xl`}>
                            All Days · Reception
                        </span>
                    </div>
                    <span className={`${raleway.className} text-xs font-bold uppercase tracking-[0.2em] text-[#a8823c]`}>
                        Open 24 Hours
                    </span>
                </div>

                <div className="flex flex-col divide-y divide-stone-200 border-y border-stone-200">
                    {contactRows.map((row) => {
                        const Icon = row.icon
                        return (
                            <div
                                key={row.label}
                                className="bi-row py-5 flex flex-col md:flex-row justify-between items-center gap-4"
                                style={{ opacity: 0 }}
                            >
                                <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 text-center md:text-left min-w-0">
                                    <span className="w-10 h-10 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-[#a8823c] shrink-0">
                                        <Icon size={18} />
                                    </span>
                                    <div className="flex flex-col md:flex-row md:items-baseline gap-1 md:gap-5 min-w-0">
                                        <h3
                                            className={`${cormorant.className} font-semibold text-2xl sm:text-3xl text-stone-900 md:w-24 shrink-0`}
                                        >
                                            {row.label}
                                        </h3>
                                        <p className={`${raleway.className} text-base sm:text-lg text-stone-600 break-all`}>
                                            {row.value}
                                        </p>
                                    </div>
                                </div>

                                <a
                                    href={row.href}
                                    className={`${raleway.className} shrink-0 border border-[#1a1612] px-7 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-[#1a1612] hover:bg-[#C9A96E] hover:border-[#C9A96E] hover:text-[#0d0b08] transition-colors cursor-pointer`}
                                >
                                    {row.action}
                                </a>
                            </div>
                        )
                    })}

                    <div
                        className="bi-row py-5 flex flex-col md:flex-row justify-between items-center gap-4"
                        style={{ opacity: 0 }}
                    >
                        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 text-center md:text-left">
                            <span className="w-10 h-10 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-[#a8823c] shrink-0">
                                <Calendar size={18} />
                            </span>
                            <h3 className={`${cormorant.className} font-semibold text-2xl sm:text-3xl text-stone-900`}>
                                Online Booking
                            </h3>
                        </div>

                        <Link
                            href="/booking"
                            className={`${raleway.className} shrink-0 bg-[#C9A96E] border border-[#C9A96E] px-7 py-2.5 rounded-full text-xs font-bold uppercase tracking-[0.2em] text-[#0d0b08] hover:bg-[#b8924a] hover:border-[#b8924a] transition-colors cursor-pointer`}
                        >
                            Book Now
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BookingInformation
