'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeaderContent from '@/components/HeaderContent'
import HeroSection from '@/components/HeroSection'
import BookingInformation from '@/components/BookingInformation'
import ContactForm from '@/components/contact/ContactForm'
import FooterPages from '@/components/FooterPages'
import { cormorant, raleway } from '../font'

gsap.registerPlugin(ScrollTrigger)

const whyChoose = [
    {
        title: 'Equipped Spaces',
        detail: 'Modern conference rooms with comfortable seating, natural light, and presentation readiness.',
    },
    {
        title: 'On-Site Hospitality',
        detail: 'Seamless transition between meetings, luxury accommodation, and fine catering.',
    },
    {
        title: 'Work & Wellness',
        detail: 'Reward guests and teams with access to our spa, sauna, jacuzzi, and hammam after sessions.',
    },
]

const EventsPageClient = () => {
    const pageRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            if (prefersReduced) {
                gsap.set('.event-reveal, .event-img-card, .event-perk', {
                    opacity: 1,
                    clearProps: 'transform,clipPath',
                })
                return
            }

            // Parallax banner
            const parallaxFrames = pageRef.current?.querySelectorAll('.event-parallax-frame') ?? []
            parallaxFrames.forEach((frame) => {
                const inner = frame.querySelector('.event-parallax-inner')
                if (!inner) return
                gsap.fromTo(
                    inner,
                    { yPercent: -6, rotation: 2.5, scale: 1.1 },
                    {
                        yPercent: 6,
                        rotation: -2.5,
                        scale: 1.1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: frame,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.6,
                        },
                    }
                )
            })

            // Image clip-path + scale reveals
            const imgCards = pageRef.current?.querySelectorAll('.event-img-card') ?? []
            imgCards.forEach((card) => {
                const inner = card.querySelector('.event-img-inner')
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 80%',
                        toggleActions: 'play none none none',
                    },
                })
                tl.fromTo(
                    card,
                    { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0 },
                    { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.0, ease: 'power3.out' }
                )
                if (inner) {
                    tl.fromTo(
                        inner,
                        { scale: 1.12 },
                        { scale: 1.1, duration: 1.3, ease: 'power2.out' },
                        '<'
                    )
                    gsap.fromTo(
                        inner,
                        { rotation: 2.5, yPercent: -4, scale: 1.1 },
                        {
                            rotation: -2.5,
                            yPercent: 4,
                            scale: 1.1,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: card,
                                start: 'top bottom',
                                end: 'bottom top',
                                scrub: 0.6,
                            },
                        }
                    )
                }
            })

            // Editorial copy blocks
            const copyBlocks = pageRef.current?.querySelectorAll('.event-copy-block') ?? []
            copyBlocks.forEach((block) => {
                const items = block.querySelectorAll('.event-reveal')
                if (!items.length) return
                gsap.fromTo(
                    items,
                    { y: 26, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.85,
                        stagger: 0.12,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: block,
                            start: 'top 80%',
                            toggleActions: 'play none none none',
                        },
                    }
                )
            })

            // 3-column perks stagger
            const perksGrid = pageRef.current?.querySelector('.event-perks-grid')
            const perks = pageRef.current?.querySelectorAll('.event-perk') ?? []
            if (perksGrid && perks.length) {
                gsap.fromTo(
                    perks,
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.75,
                        stagger: 0.12,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: perksGrid,
                            start: 'top 82%',
                            toggleActions: 'play none none none',
                        },
                    }
                )
            }
        }, pageRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef}>
            <HeroSection
                subTitle="Meetings & Corporate Events"
                title="Where work and relax come together"
                description="Hotel & Spa Golden Hills offers well-equipped conference rooms, professional staff, a beautiful environment, and wonderful Wellness & Spa."
                type="home"
                HeroSectionImage="/assets/events/meetingRoom.jpg"
                isButton={true}
                buttonContent="Explore Spaces"
                buttonDestination="#events"
            />

            <div id="events">
                <div className="py-10 sm:py-16">
                    <HeaderContent
                        subtitle="Corporate Excellence"
                        title="Success of business meetings, trainings, and conferences is the result of hard work and the right hotel partner."
                        isLong={true}
                    />
                </div>

                {/* Full-bleed parallax showcase */}
                <section className="event-parallax-frame relative h-[72vh] sm:h-[85vh] w-full overflow-hidden">
                    <div className="event-parallax-inner absolute -inset-y-14 inset-x-0 will-change-transform">
                        <Image
                            src="/assets/events/meetingRoom2.jpg"
                            alt="Golden Hills Conference Room"
                            fill
                            className="object-cover object-center"
                        />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/15 pointer-events-none" />
                </section>

                {/* Conferences Section */}
                <section className="py-12 sm:py-20">
                    <HeaderContent
                        subtitle="Conferences"
                        title="The right space for conferences and congresses"
                    />
                    <div className="w-full max-w-6xl flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-16 px-6 sm:px-10 mx-auto">
                        <div className="w-full lg:flex-1">
                            <div
                                className="event-img-card relative w-full aspect-4/5 overflow-hidden shadow-xl"
                                style={{ opacity: 0 }}
                            >
                                <div className="event-img-inner absolute inset-0 will-change-transform">
                                    <Image
                                        src="/assets/events/meetingRoom2.jpg"
                                        alt="Meeting Room"
                                        fill
                                        className="object-cover object-center"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="event-copy-block flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
                            <span
                                className={`${raleway.className} event-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}
                                style={{ opacity: 0 }}
                            >
                                Professional Atmosphere
                            </span>
                            <div className="event-reveal w-16 h-px bg-[#C9A96E]" style={{ opacity: 0 }} />
                            <h3
                                className={`${cormorant.className} event-reveal text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 leading-tight`}
                                style={{ opacity: 0 }}
                            >
                                Focus, Comfort &amp; Refined Service
                            </h3>
                            <p
                                className={`${raleway.className} event-reveal text-lg sm:text-xl text-stone-600 leading-relaxed max-w-xl`}
                                style={{ opacity: 0 }}
                            >
                                Hotel &amp; Spa Golden Hills is where work and relaxation come
                                together. Enjoy well-equipped conference rooms, attentive
                                professional staff, an inspiring environment, and complete access to
                                our signature Wellness &amp; Spa.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Business Meetings Section */}
                <section className="py-12 sm:py-20">
                    <HeaderContent
                        subtitle="Business Meetings"
                        title="Combines focused work with restorative comfort"
                    />
                    <div className="w-full max-w-6xl flex flex-col-reverse lg:flex-row justify-between items-center gap-12 lg:gap-16 px-6 sm:px-10 mx-auto">
                        <div className="event-copy-block flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
                            <span
                                className={`${raleway.className} event-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}
                                style={{ opacity: 0 }}
                            >
                                Tailored Gatherings
                            </span>
                            <div className="event-reveal w-16 h-px bg-[#C9A96E]" style={{ opacity: 0 }} />
                            <h3
                                className={`${cormorant.className} event-reveal text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 leading-tight`}
                                style={{ opacity: 0 }}
                            >
                                Designed for Productive Days
                            </h3>
                            <p
                                className={`${raleway.className} event-reveal text-lg sm:text-xl text-stone-600 leading-relaxed max-w-xl`}
                                style={{ opacity: 0 }}
                            >
                                When it is time for meetings with partners or colleagues, trainings,
                                congresses, or presentations, you deserve a space where every guest
                                feels completely at ease.
                            </p>
                        </div>

                        <div className="w-full lg:flex-1">
                            <div
                                className="event-img-card relative w-full aspect-4/5 overflow-hidden shadow-xl"
                                style={{ opacity: 0 }}
                            >
                                <div className="event-img-inner absolute inset-0 will-change-transform">
                                    <Image
                                        src="/assets/events/meetingRoom.jpg"
                                        alt="Golden Hills Business Meeting Room"
                                        fill
                                        className="object-cover object-center"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Why Choose Strip */}
                    <div className="event-perks-grid max-w-6xl mx-auto px-6 sm:px-10 pt-20">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-stone-200 py-12 text-center">
                            {whyChoose.map((perk) => (
                                <div
                                    key={perk.title}
                                    className="event-perk flex flex-col items-center gap-2.5 px-4"
                                    style={{ opacity: 0 }}
                                >
                                    <h4
                                        className={`${cormorant.className} text-3xl font-semibold text-stone-900`}
                                    >
                                        {perk.title}
                                    </h4>
                                    <p
                                        className={`${raleway.className} text-base sm:text-lg text-stone-600 leading-relaxed max-w-xs`}
                                    >
                                        {perk.detail}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>

            <BookingInformation />
            <ContactForm />
            <FooterPages
                subtitle="Rooms"
                title="Accommodation options for your guests and business partners in Golden Hills"
                ButtonDestination="/accommodation"
            />
        </div>
    )
}

export default EventsPageClient
