'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'
import HeroSection from '@/components/HeroSection'
import SecondaryButton from '@/components/SecondaryButton'
import FooterPages from '@/components/FooterPages'
import { cormorant, ebGaramond, raleway } from '../font'

gsap.registerPlugin(ScrollTrigger)

const features = [
    'Helpful, attentive staff',
    'Warm family atmosphere',
    'Signature thermal wellness',
    'Extensive spa & relaxation center',
    'Exceptional gastronomy & Italian dining',
    'In the heart of Sétif',
    'Modern congress & event center',
]

const featuresImage = [
    {
        path: '/assets/HotelReception1.jpg',
        alt: 'Hotel Reception Golden Hills',
    },
    {
        path: '/assets/HotelReception2.jpg',
        alt: 'Hotel Reception 2 Golden Hills',
    },
]

const servicesCard = [
    {
        image: '/assets/spa/jacuzzi.JPG',
        title: 'Spa',
        subTitle: 'An oasis of peace and relaxation',
        buttonContent: 'Wellness',
        ButtonDestination: '/wellness-spa',
    },
    {
        image: '/assets/rooms/ServiceImage.jpg',
        title: 'Rooms',
        subTitle: 'Comfortable, refined accommodation',
        buttonContent: 'Rooms',
        ButtonDestination: '/accommodation',
    },
    {
        image: '/assets/events/meetingRoom2.jpg',
        title: 'Events',
        subTitle: 'Combining work and celebrations',
        buttonContent: 'Events',
        ButtonDestination: '/events',
    },
    {
        image: '/assets/gastro/gastro2.jpg',
        title: 'Gastro',
        subTitle: 'An exceptional gastronomic experience',
        buttonContent: 'Gastro',
        ButtonDestination: '/gastro',
    },
]

const HotelPageClient = () => {
    const pageRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            if (prefersReduced) {
                gsap.set(
                    '.hotel-reveal, .hotel-hairline, .hotel-img-card, .hotel-feature-item, .hotel-service-card',
                    { opacity: 1, clearProps: 'transform,clipPath' }
                )
                return
            }

            // Section reveals (staggered per block)
            const sections = pageRef.current?.querySelectorAll('.hotel-section') ?? []
            sections.forEach((section) => {
                const line = section.querySelector('.hotel-hairline')
                const reveals = section.querySelectorAll('.hotel-reveal')

                const tl = gsap.timeline({
                    defaults: { ease: 'power3.out' },
                    scrollTrigger: {
                        trigger: section,
                        start: 'top 78%',
                        toggleActions: 'play none none none',
                    },
                })

                if (line) {
                    tl.fromTo(
                        line,
                        { scaleX: 0, opacity: 0 },
                        { scaleX: 1, opacity: 1, duration: 0.75, ease: 'power2.inOut' }
                    )
                }

                if (reveals.length) {
                    tl.fromTo(
                        reveals,
                        { y: 28, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 },
                        line ? '-=0.45' : 0
                    )
                }
            })

            // Feature list stagger
            const featureList = pageRef.current?.querySelector('.hotel-feature-list')
            const featureItems = pageRef.current?.querySelectorAll('.hotel-feature-item') ?? []
            if (featureList && featureItems.length) {
                gsap.fromTo(
                    featureItems,
                    { x: -20, opacity: 0 },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 0.65,
                        stagger: 0.08,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: featureList,
                            start: 'top 78%',
                            toggleActions: 'play none none none',
                        },
                    }
                )
            }

            // Clip-path & scale image reveals
            const imgCards = pageRef.current?.querySelectorAll('.hotel-img-card') ?? []
            imgCards.forEach((card) => {
                const inner = card.querySelector('.hotel-img-inner')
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

            // Scroll-linked parallax frames
            const parallaxFrames = pageRef.current?.querySelectorAll('.hotel-parallax-frame') ?? []
            parallaxFrames.forEach((frame) => {
                const inner = frame.querySelector('.hotel-parallax-inner')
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

            // Services 2x2 grid stagger
            const serviceGrid = pageRef.current?.querySelector('.hotel-services-grid')
            const serviceCards = pageRef.current?.querySelectorAll('.hotel-service-card') ?? []
            if (serviceGrid && serviceCards.length) {
                gsap.fromTo(
                    serviceCards,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.9,
                        stagger: 0.14,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: serviceGrid,
                            start: 'top 78%',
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
                subTitle="Golden Hills Hotel & Spa"
                title="One of the most popular hotels in Sétif"
                type="home"
                HeroSectionImage="/assets/hotelOutside.jpg"
                isButton={true}
                buttonContent="Discover Our Story"
                buttonDestination="#about"
            />

            {/* Intro Story Section */}
            <section
                id="about"
                className="hotel-section w-full max-w-7xl flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-16 px-6 sm:px-10 py-20 sm:py-28 mx-auto"
            >
                <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-5">
                    <span
                        className={`${raleway.className} hotel-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c]`}
                        style={{ opacity: 0 }}
                    >
                        Our Story
                    </span>
                    <div
                        className="hotel-hairline w-20 h-px bg-[#C9A96E] origin-center lg:origin-left"
                        style={{ opacity: 0 }}
                    />
                    <h2
                        className={`${ebGaramond.className} hotel-reveal text-3xl sm:text-4xl lg:text-5xl font-medium text-stone-900 leading-tight`}
                        style={{ opacity: 0 }}
                    >
                        Dear guests, we would like to welcome you to Wellness Hotel Golden Hills.
                    </h2>
                    <p
                        className={`${raleway.className} hotel-reveal text-base sm:text-lg text-stone-600 leading-relaxed max-w-2xl`}
                        style={{ opacity: 0 }}
                    >
                        Your favorite place to stay is the one where genuine hospitality is felt in
                        every detail. Since 2025, our vision has grown into an exceptional destination
                        in the heart of Sétif—a refined sanctuary bringing together peaceful thermal
                        wellness, modern rooms, and memorable dining. Thanks to you, our guests,
                        Golden Hills continues to stand out as one of the most welcoming hotels in
                        Algeria.
                    </p>
                </div>

                <div className="w-full lg:flex-1">
                    <div
                        className="hotel-img-card relative w-full overflow-hidden shadow-xl"
                        style={{ aspectRatio: '4/5', opacity: 0 }}
                    >
                        <div className="hotel-img-inner absolute inset-0 will-change-transform">
                            <Image
                                src="/assets/HotelReceptionNew.jpg"
                                alt="Hotel Reception Golden Hills"
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Sticky Features + Gallery */}
            <section className="w-full max-w-7xl flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16 px-6 sm:px-10 py-12 sm:py-20 mx-auto">
                <div className="hotel-feature-list w-full lg:flex-1 lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center">
                    <span
                        className={`${raleway.className} text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c] mb-3`}
                    >
                        What Sets Us Apart
                    </span>
                    <h2
                        className={`${cormorant.className} text-4xl sm:text-5xl font-semibold text-stone-900 mb-8`}
                    >
                        Crafted for Every Stay
                    </h2>

                    <div className="flex flex-col divide-y divide-stone-200 border-y border-stone-200">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="hotel-feature-item py-4 sm:py-5 flex items-center gap-4"
                                style={{ opacity: 0 }}
                            >
                                <span className="w-8 h-8 rounded-full bg-[#C9A96E]/15 flex items-center justify-center shrink-0">
                                    <Check size={15} className="text-[#a8823c]" />
                                </span>
                                <p
                                    className={`${cormorant.className} text-2xl sm:text-[28px] font-medium text-stone-900`}
                                >
                                    {feature}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="w-full lg:flex-1 flex flex-col gap-6">
                    {featuresImage.map((featureImage, index) => (
                        <div
                            className="hotel-img-card relative w-full overflow-hidden shadow-lg"
                            style={{ aspectRatio: '4/5', opacity: 0 }}
                            key={index}
                        >
                            <div className="hotel-img-inner absolute inset-0 will-change-transform">
                                <Image
                                    src={featureImage.path}
                                    fill
                                    alt={featureImage.alt}
                                    className="object-cover"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* About Statement */}
            <section className="hotel-section py-20 sm:py-28 px-6 flex flex-col items-center justify-center text-center">
                <span
                    className={`${raleway.className} hotel-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c] mb-4`}
                    style={{ opacity: 0 }}
                >
                    About us
                </span>
                <div
                    className="hotel-hairline w-20 h-px bg-[#C9A96E] mb-8 origin-center"
                    style={{ opacity: 0 }}
                />
                <div className={`${ebGaramond.className} max-w-4xl flex flex-col gap-3`}>
                    <h2
                        className="hotel-reveal text-4xl sm:text-5xl lg:text-6xl leading-[1.15] text-stone-900 font-medium"
                        style={{ opacity: 0 }}
                    >
                        Thanks to the satisfaction of our guests, the hotel grows
                    </h2>
                    <p
                        className="hotel-reveal text-3xl sm:text-4xl lg:text-5xl text-stone-500 italic"
                        style={{ opacity: 0 }}
                    >
                        and modernizes every year
                    </p>
                </div>
            </section>

            {/* Parallax Exterior Showcase */}
            <section className="w-full max-w-11/12 xl:max-w-6xl mx-auto pb-16 sm:pb-24">
                <div className="hotel-parallax-frame relative h-[65vh] sm:h-[78vh] w-full overflow-hidden shadow-xl">
                    <div className="hotel-parallax-inner absolute -inset-y-14 inset-x-0 will-change-transform">
                        <Image
                            src="/assets/HotelOutsideNew.jpg"
                            alt="Hotel Golden Hills outside"
                            fill
                            className="object-cover object-center"
                        />
                    </div>
                </div>
            </section>

            {/* Commitment Copy */}
            <section className="hotel-section py-12 sm:py-20 px-6 flex flex-col gap-6 items-center justify-center text-center">
                <h2
                    className={`${cormorant.className} hotel-reveal font-semibold max-w-4xl text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-snug`}
                    style={{ opacity: 0 }}
                >
                    We care very much about making you feel comfortable with us, so feedback on our
                    services is deeply important to us.
                </h2>
                <p
                    className={`${raleway.className} hotel-reveal font-normal max-w-3xl text-lg sm:text-xl text-stone-600 leading-relaxed`}
                    style={{ opacity: 0 }}
                >
                    If our services ever fall short of your expectations, please reach out—we will
                    do everything to resolve your requirements promptly. Do not hesitate to contact
                    our team, who are always here for you. We are grateful for a dedicated staff
                    that shares our genuine sense of hospitality.
                </p>
            </section>

            {/* Parallax Spa Showcase */}
            <section className="w-full max-w-11/12 xl:max-w-6xl mx-auto py-12 sm:py-20">
                <div className="hotel-parallax-frame relative h-[65vh] sm:h-[78vh] w-full overflow-hidden shadow-xl">
                    <div className="hotel-parallax-inner absolute -inset-y-14 inset-x-0 will-change-transform">
                        <Image
                            src="/assets/spa/jacuzzi.JPG"
                            alt="Golden Hills Spa Jacuzzi"
                            fill
                            className="object-cover object-center"
                        />
                    </div>
                </div>
            </section>

            {/* Services Statement */}
            <section className="hotel-section py-20 sm:py-24 px-6 flex flex-col items-center justify-center text-center">
                <span
                    className={`${raleway.className} hotel-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c] mb-4`}
                    style={{ opacity: 0 }}
                >
                    Services
                </span>
                <div
                    className="hotel-hairline w-20 h-px bg-[#C9A96E] mb-8 origin-center"
                    style={{ opacity: 0 }}
                />
                <div className={`${ebGaramond.className} max-w-4xl flex flex-col gap-3`}>
                    <h2
                        className="hotel-reveal text-4xl sm:text-5xl lg:text-6xl leading-[1.15] text-stone-900 font-medium"
                        style={{ opacity: 0 }}
                    >
                        Our offer is focused on restoring health, comfort, and
                    </h2>
                    <p
                        className="hotel-reveal text-3xl sm:text-4xl lg:text-5xl text-stone-500 italic"
                        style={{ opacity: 0 }}
                    >
                        maintaining lasting vitality
                    </p>
                </div>
            </section>

            {/* Services 2x2 Grid */}
            <section className="flex justify-center items-center pb-20 sm:pb-28 px-6">
                <div className="hotel-services-grid grid grid-cols-1 md:grid-cols-2 w-full max-w-6xl gap-6 lg:gap-8">
                    {servicesCard.map((service, index) => (
                        <div
                            key={index}
                            className="hotel-service-card group relative h-[62vh] sm:h-[70vh] w-full overflow-hidden shadow-lg"
                            style={{ opacity: 0 }}
                        >
                            <Image
                                src={service.image}
                                alt={service.title}
                                fill
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20 transition-opacity duration-500 group-hover:from-black/90" />

                            <div className="absolute inset-0 p-8 sm:p-10 flex flex-col justify-end items-start text-left text-white gap-3">
                                <span
                                    className={`${raleway.className} text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-[#e6c77c]`}
                                >
                                    {service.title}
                                </span>
                                <h3
                                    className={`${cormorant.className} text-3xl sm:text-4xl font-semibold leading-tight mb-3`}
                                >
                                    {service.subTitle}
                                </h3>
                                <SecondaryButton
                                    content={service.buttonContent}
                                    destination={service.ButtonDestination}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <FooterPages
                subtitle="accommodation"
                title="Choose your Room"
                ButtonDestination="/accommodation"
            />
        </div>
    )
}

export default HotelPageClient
