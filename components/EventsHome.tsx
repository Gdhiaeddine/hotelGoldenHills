'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, raleway } from '@/app/font'
import Image from 'next/image'
import PrimaryButton from './PrimaryButton'

gsap.registerPlugin(ScrollTrigger)

const perks = [
    {
        label: 'Meeting Spaces',
        detail: 'Quiet, sunlit rooms tailored for focused sessions.',
    },
    {
        label: 'On-Site Stay',
        detail: 'Seamless comfort for traveling teams and guests.',
    },
    {
        label: 'Quality Catering',
        detail: 'Fresh breaks and business dining handled in-house.',
    },
]

const EventsHome = () => {
    const eventTitle = 'For companies'
    const eventDescription =
        'Experience formal business meetings in a completely different atmosphere. Our thoughtfully designed event spaces pair modern presentation comfort with attentive hospitality, refined accommodation, and freshly prepared culinary service.'
    const eventImage = '/assets/events/meetingRoom.jpg'

    const sectionRef = useRef<HTMLDivElement>(null)
    const frameRef = useRef<HTMLDivElement>(null)
    const parallaxRef = useRef<HTMLDivElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const cardItems = cardRef.current?.querySelectorAll('.event-reveal') ?? []

            if (prefersReduced) {
                gsap.set([frameRef.current, cardRef.current, ...Array.from(cardItems)], {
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
                frameRef.current,
                { opacity: 0, scale: 0.96 },
                { opacity: 1, scale: 1, duration: 1.0 }
            )
                .fromTo(
                    cardRef.current,
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.85 },
                    '-=0.55'
                )
                .fromTo(
                    cardItems,
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.65, stagger: 0.09 },
                    '-=0.45'
                )

            if (parallaxRef.current) {
                gsap.fromTo(
                    parallaxRef.current,
                    { yPercent: -5, rotation: 2.5, scale: 1.08 },
                    {
                        yPercent: 5,
                        rotation: -2.5,
                        scale: 1.08,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: frameRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.6,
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
            className="w-full max-w-11/12 mx-auto py-12 sm:py-20 flex items-center justify-center"
        >
            <div
                ref={frameRef}
                className="relative min-h-[82vh] w-full overflow-hidden flex items-center justify-center py-12 px-4 sm:px-8"
                style={{ opacity: 0 }}
            >
                {/* Parallax background image */}
                <div
                    ref={parallaxRef}
                    className="absolute -inset-y-12 inset-x-0 will-change-transform"
                >
                    <Image
                        src={eventImage}
                        alt={eventTitle}
                        fill
                        className="object-cover object-center"
                        priority
                    />
                </div>
                <div className="absolute inset-0 bg-black/35 pointer-events-none" />

                {/* Overlay */}
                <div
                    ref={cardRef}
                    className="relative z-10 bg-white/95 backdrop-blur-sm p-3 sm:p-5 shadow-2xl max-w-3xl w-full"
                    style={{ opacity: 0 }}
                >
                    <div className="border border-[#C9A96E]/60 px-6 sm:px-12 py-10 sm:py-12 text-center flex flex-col gap-5">
                        <span
                            className={`${raleway.className} event-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}
                        >
                            Meetings &amp; Corporate Events
                        </span>
                        <h2
                            className={`${cormorant.className} event-reveal text-4xl sm:text-5xl font-semibold text-stone-900`}
                        >
                            {eventTitle}
                        </h2>
                        <p
                            className={`${raleway.className} event-reveal text-stone-600 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto`}
                        >
                            {eventDescription}
                        </p>

                        <div className="event-reveal grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-stone-200 py-6 my-2 text-center">
                            {perks.map((perk) => (
                                <div key={perk.label} className="flex flex-col gap-1.5">
                                    <h3
                                        className={`${cormorant.className} text-2xl font-semibold text-stone-900`}
                                    >
                                        {perk.label}
                                    </h3>
                                    <p
                                        className={`${raleway.className} text-sm sm:text-base text-stone-600 leading-relaxed`}
                                    >
                                        {perk.detail}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="event-reveal w-max mx-auto pt-2">
                            <PrimaryButton content="More" destination="/events" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default EventsHome
