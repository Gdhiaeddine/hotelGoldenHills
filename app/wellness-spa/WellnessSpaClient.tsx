'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroSection from '@/components/HeroSection'
import HeaderContent from '@/components/HeaderContent'
import BookingInformation from '@/components/BookingInformation'
import FooterPages from '@/components/FooterPages'
import SpaIntro from '@/components/spa/SpaIntro'
import { cormorant, raleway } from '../font'

gsap.registerPlugin(ScrollTrigger)

const experiences = [
    {
        subtitle: 'Jacuzzi',
        title: 'Relaxation Jacuzzi designed for deep thermal comfort',
        fullImage: '/assets/spa/jacuzzi.JPG',
        fullAlt: 'Golden Hills Jacuzzi',
        sideImage: '/assets/spa/jacuzziSide.JPG',
        sideAlt: 'Golden Hills Jacuzzi Detail',
        eyebrow: 'Hydrotherapy Escape',
        heading: 'Soothing Warmth & Calm',
        description:
            'Come and unwind in our Golden Hills Jacuzzi, where warm soothing water and a relaxing atmosphere help you release stress and restore your energy. Designed for your comfort and well-being, it offers a perfect moment of relaxation guided by our professional team.',
        imageFirst: true,
    },
    {
        subtitle: 'SPA',
        title: 'Enter the sauna world in our Wellness & Spa',
        fullImage: '/assets/spa/saunaFull.JPG',
        fullAlt: 'Golden Hills Sauna',
        sideImage: '/assets/spa/saunaSide.JPG',
        sideAlt: 'Sauna Hotel Golden Hills',
        eyebrow: 'Dry Heat Renewal',
        heading: 'Purify Body & Mind',
        description:
            'Step into our Golden Hills Sauna and enjoy the soothing heat that relaxes your body and calms your mind. The gentle warmth helps relieve tension, ease tired muscles, and improve circulation. Our priority is your well-being and total relaxation.',
        imageFirst: false,
    },
    {
        subtitle: 'Hammam Turk',
        title: 'Traditional Turkish Hammam Experience',
        fullImage: '/assets/spa/hammamTurk.JPG',
        fullAlt: 'Hammam Turk Hotel Golden Hills',
        sideImage: '/assets/spa/hammamTurkSide.JPG',
        sideAlt: 'Hammam Turk Detail Golden Hills',
        eyebrow: 'Timeless Steam Ritual',
        heading: 'Authentic Turkish Serenity',
        description:
            'Discover the traditional Turkish Hammam at Golden Hills, where warm steam and gentle rituals cleanse your body and relax your mind. This authentic experience helps purify the skin and release deep tension in a tranquil, timeless setting.',
        imageFirst: true,
    },
]

const WellnessSpaClient = () => {
    const pageRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            if (prefersReduced) {
                gsap.set('.spa-reveal, .spa-img-card, .spa-banner-text', {
                    opacity: 1,
                    clearProps: 'transform,clipPath',
                })
                return
            }

            // Full-bleed banner text reveal
            const bannerText = pageRef.current?.querySelector('.spa-banner-text')
            if (bannerText) {
                gsap.fromTo(
                    bannerText,
                    { y: 36, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.0,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: bannerText,
                            start: 'top 85%',
                            toggleActions: 'play none none none',
                        },
                    }
                )
            }

            // Parallax frames
            const parallaxFrames = pageRef.current?.querySelectorAll('.spa-parallax-frame') ?? []
            parallaxFrames.forEach((frame) => {
                const inner = frame.querySelector('.spa-parallax-inner')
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

            // Side image clip-path + scale reveals
            const imgCards = pageRef.current?.querySelectorAll('.spa-img-card') ?? []
            imgCards.forEach((card) => {
                const inner = card.querySelector('.spa-img-inner')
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

            // Editorial text block reveals
            const copyBlocks = pageRef.current?.querySelectorAll('.spa-copy-block') ?? []
            copyBlocks.forEach((block) => {
                const items = block.querySelectorAll('.spa-reveal')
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
        }, pageRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef}>
            <HeroSection
                subTitle="Thermal Sanctuary"
                title="Wellness & SPA"
                description="Extensive wellness. Thermal spring. Team of therapists."
                type="home"
                HeroSectionImage="/assets/spa/jacuzziWide.JPG"
                isButton={true}
                buttonContent="Explore Spa"
                buttonDestination="#spa-intro"
            />

            <SpaIntro />

            {/* Full-bleed atmospheric banner */}
            <section className="spa-parallax-frame relative h-[78vh] sm:h-[90vh] w-full overflow-hidden">
                <div className="spa-parallax-inner absolute -inset-y-14 inset-x-0 will-change-transform">
                    <Image
                        src="/assets/spa/jacuzziFull.JPG"
                        alt="True oasis of relaxation"
                        fill
                        className="object-cover object-center"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 pointer-events-none" />
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 sm:pb-24 px-6 text-center">
                    <div className="spa-banner-text flex flex-col items-center gap-3" style={{ opacity: 0 }}>
                        <span
                            className={`${raleway.className} text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#e6c77c]`}
                        >
                            Pure Serenity
                        </span>
                        <h2
                            className={`${cormorant.className} font-semibold text-4xl sm:text-6xl text-white drop-shadow-md`}
                        >
                            True oasis of relaxation
                        </h2>
                    </div>
                </div>
            </section>

            {/* Spa Experiences */}
            <div className="py-12 sm:py-20">
                {experiences.map((exp) => (
                    <section key={exp.subtitle} className="pb-16 sm:pb-24">
                        <HeaderContent subtitle={exp.subtitle} title={exp.title} />

                        {/* Full parallax showcase */}
                        <div className="max-w-11/12 xl:max-w-6xl mx-auto pb-14 sm:pb-20">
                            <div className="spa-parallax-frame relative h-[65vh] sm:h-[78vh] w-full overflow-hidden shadow-xl">
                                <div className="spa-parallax-inner absolute -inset-y-14 inset-x-0 will-change-transform">
                                    <Image
                                        src={exp.fullImage}
                                        alt={exp.fullAlt}
                                        fill
                                        className="object-cover object-center"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Split image + editorial copy */}
                        <div className="w-full max-w-6xl flex flex-col lg:flex-row justify-between items-center gap-12 lg:gap-16 px-6 sm:px-10 mx-auto">
                            <div
                                className={`w-full lg:flex-1 ${
                                    exp.imageFirst ? 'lg:order-1' : 'lg:order-2'
                                }`}
                            >
                                <div
                                    className="spa-img-card relative w-full aspect-4/5 overflow-hidden shadow-xl"
                                    style={{ opacity: 0 }}
                                >
                                    <div className="spa-img-inner absolute inset-0 will-change-transform">
                                        <Image
                                            src={exp.sideImage}
                                            fill
                                            alt={exp.sideAlt}
                                            className="object-cover object-center"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`spa-copy-block flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-5 ${
                                    exp.imageFirst ? 'lg:order-2' : 'lg:order-1'
                                }`}
                            >
                                <span
                                    className={`${raleway.className} spa-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}
                                    style={{ opacity: 0 }}
                                >
                                    {exp.eyebrow}
                                </span>
                                <div className="spa-reveal w-16 h-px bg-[#C9A96E]" style={{ opacity: 0 }} />
                                <h3
                                    className={`${cormorant.className} spa-reveal text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 leading-tight`}
                                    style={{ opacity: 0 }}
                                >
                                    {exp.heading}
                                </h3>
                                <p
                                    className={`${raleway.className} spa-reveal text-lg sm:text-xl text-stone-600 leading-relaxed max-w-xl`}
                                    style={{ opacity: 0 }}
                                >
                                    {exp.description}
                                </p>
                            </div>
                        </div>
                    </section>
                ))}
            </div>

            <BookingInformation />
            <FooterPages
                subtitle="Next"
                title="Gastronomy in hotel Golden Hills"
                ButtonDestination="/gastro"
            />
        </div>
    )
}

export default WellnessSpaClient
