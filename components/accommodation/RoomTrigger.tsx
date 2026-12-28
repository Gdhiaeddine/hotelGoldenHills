'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, raleway } from '@/app/font'
import { ChevronDown } from 'lucide-react'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const privileges = [
    {
        title: 'To make your stay tasty',
        content:
            'Rich breakfast buffet at the hotel restaurant from 7:00 AM to 10:00 AM (holidays and weekends 7:30 AM to 10:30 AM). Enjoy 15% discount on catering services with Gold loyalty profile and 10% with Silver loyalty profile.',
    },
    {
        title: 'Wellness & Relaxation',
        content:
            'Enjoy our full spa facilities including sauna, traditional hammam, and jacuzzi. Exclusive access for hotel guests from 7:00 AM to 9:00 PM daily. Book treatments in advance to secure your preferred time slot.',
    },
    {
        title: 'Concierge Services',
        content:
            'Our concierge team is available 24/7 to assist with reservations, transport, and local recommendations. Private airport transfers are available upon request, along with complimentary city maps and guides at check-in.',
    },
    {
        title: 'Room Amenities',
        content:
            'All rooms feature premium bedding, individual climate control, and high-speed Wi-Fi. Minibars are restocked daily with quality products and seasonal beverages, and evening turndown service is available upon request.',
    },
]

const RoomTrigger = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0)
    const sectionRef = useRef<HTMLDivElement>(null)
    const parallaxRef = useRef<HTMLDivElement>(null)

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index)
    }

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const headItems = sectionRef.current?.querySelectorAll('.rt-head') ?? []
            const rows = sectionRef.current?.querySelectorAll('.rt-row') ?? []

            if (prefersReduced) {
                gsap.set([...Array.from(headItems), ...Array.from(rows)], {
                    opacity: 1,
                    clearProps: 'transform',
                })
                return
            }

            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 76%',
                    toggleActions: 'play none none none',
                },
            })

            tl.fromTo(
                headItems,
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }
            ).fromTo(
                rows,
                { y: 26, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
                '-=0.4'
            )

            if (parallaxRef.current) {
                gsap.fromTo(
                    parallaxRef.current,
                    { yPercent: -5 },
                    {
                        yPercent: 5,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: true,
                        },
                    }
                )
            }
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="min-h-screen relative flex flex-col justify-center items-center py-20 px-4 sm:px-6 overflow-hidden"
        >
            <div ref={parallaxRef} className="absolute -inset-y-12 inset-x-0 will-change-transform">
                <Image
                    src="/assets/suites/SuiteSofa.JPG"
                    alt="Golden Hills Suite interior"
                    fill
                    className="object-cover object-center"
                    priority
                />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75 pointer-events-none" />

            <div className="relative z-10 w-full max-w-3xl flex flex-col gap-3">
                <div className="text-center mb-8 flex flex-col items-center gap-3">
                    <span
                        className={`${raleway.className} rt-head text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#e6c77c]`}
                        style={{ opacity: 0 }}
                    >
                        Guest Privileges
                    </span>
                    <h2
                        className={`${cormorant.className} rt-head text-4xl sm:text-5xl font-semibold text-white`}
                        style={{ opacity: 0 }}
                    >
                        Included With Every Stay
                    </h2>
                </div>

                {privileges.map((item, index) => {
                    const isOpen = openIndex === index
                    return (
                        <div
                            key={item.title}
                            style={{ opacity: 0 }}
                            className={`rt-row rounded-sm border transition-all duration-300 backdrop-blur-md ${
                                isOpen
                                    ? 'bg-white/95 border-[#C9A96E] text-stone-900 shadow-xl'
                                    : 'bg-black/35 border-white/25 text-white hover:border-[#C9A96E]/60'
                            }`}
                        >
                            <button
                                type="button"
                                onClick={() => toggle(index)}
                                className="w-full flex justify-between items-center p-5 sm:p-6 text-left cursor-pointer"
                            >
                                <h3 className={`${cormorant.className} text-2xl sm:text-3xl font-semibold`}>
                                    {item.title}
                                </h3>
                                <span
                                    className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${
                                        isOpen
                                            ? 'rotate-180 border-[#C9A96E] bg-[#C9A96E]/15 text-[#a8823c]'
                                            : 'border-white/50 text-white'
                                    }`}
                                >
                                    <ChevronDown size={18} />
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-400 ${
                                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                }`}
                            >
                                <p
                                    className={`${raleway.className} px-5 sm:px-6 pb-6 text-base sm:text-lg leading-relaxed text-stone-600`}
                                >
                                    {item.content}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default RoomTrigger
