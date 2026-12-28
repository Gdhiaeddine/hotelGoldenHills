'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'
import { cormorant, ebGaramond, raleway } from '../app/font'
import SecondaryButton from './SecondaryButton'

gsap.registerPlugin(ScrollTrigger)

const panels = [
    {
        src: '/assets/spa/sauna.JPG',
        alt: 'Sauna',
        title: 'Sauna',
        subtitle: 'Dry Heat Renewal',
        description:
            'Release deep tension and stimulate circulation in our warm cedar-lined sauna built for complete tranquility.',
    },
    {
        src: '/assets/spa/jacuzzi.JPG',
        alt: 'Jacuzzi',
        title: 'Jacuzzi',
        subtitle: 'Hydrotherapy Escape',
        description:
            'Unwind in gently heated bubbling waters that soothe tired muscles and calm the mind.',
    },
    {
        src: '/assets/spa/hammamTurk.JPG',
        alt: 'Hammam Turk',
        title: 'Hammam Turk',
        subtitle: 'Timeless Steam Ritual',
        description:
            'Experience authentic Turkish steam bathing crafted to purify the skin and restore lasting balance.',
    },
]

const WellnessSpa = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const headerRef = useRef<HTMLDivElement>(null)
    const ctaRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const headerItems = headerRef.current?.querySelectorAll('.spa-header-item') ?? []
            const panelEls = sectionRef.current?.querySelectorAll('.spa-panel') ?? []
            const imgEls = sectionRef.current?.querySelectorAll('.spa-image') ?? []
            const textEls = sectionRef.current?.querySelectorAll('.spa-text') ?? []

            if (prefersReduced) {
                gsap.set(
                    [...Array.from(headerItems), ...Array.from(panelEls), ...Array.from(textEls), ctaRef.current],
                    { opacity: 1, clearProps: 'transform' }
                )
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
                headerItems,
                { y: 24, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 }
            )
                .fromTo(
                    panelEls,
                    { y: 40, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.9, stagger: 0.14 },
                    '-=0.3'
                )
                .fromTo(
                    imgEls,
                    { scale: 1.09 },
                    { scale: 1, duration: 1.3, stagger: 0.14, ease: 'power2.out' },
                    '<'
                )
                .fromTo(
                    textEls,
                    { y: 22, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.75, stagger: 0.1 },
                    '-=0.8'
                )
                .fromTo(
                    ctaRef.current,
                    { y: 18, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7 },
                    '-=0.4'
                )

            imgEls.forEach((img) => {
                gsap.fromTo(
                    img,
                    { rotation: 2.5, yPercent: -4, scale: 1.12 },
                    {
                        rotation: -2.5,
                        yPercent: 4,
                        scale: 1.12,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: img.parentElement ?? img,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.6,
                        },
                    }
                )
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="w-full mb-16">
            {/* Header Band */}
            <div ref={headerRef} className="max-w-4xl mx-auto text-center px-6 pt-12 pb-14 flex flex-col items-center gap-4">
                <span
                    className={`${raleway.className} spa-header-item text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c]`}
                    style={{ opacity: 0 }}
                >
                    Wellness &amp; Spa
                </span>
                <h2
                    className={`${cormorant.className} spa-header-item text-4xl sm:text-5xl lg:text-6xl font-semibold text-stone-900 leading-tight`}
                    style={{ opacity: 0 }}
                >
                    Restore Body &amp; Mind
                </h2>
                <p
                    className={`${raleway.className} spa-header-item text-lg sm:text-xl text-stone-600 leading-relaxed max-w-2xl`}
                    style={{ opacity: 0 }}
                >
                    Step into a quiet sanctuary of warmth, steam, and stillness. Every thermal
                    experience is designed to melt stress away and leave you deeply revitalized.
                </p>
            </div>

            {/* Three full-height panels */}
            <div className="relative flex flex-col lg:flex-row overflow-hidden">
                {panels.map((panel) => (
                    <div
                        key={panel.title}
                        className="spa-panel group relative h-[72vh] lg:h-[85vh] w-full overflow-hidden"
                        style={{ opacity: 0 }}
                    >
                        <div className="spa-image absolute inset-0 will-change-transform">
                            <Image
                                src={panel.src}
                                alt={panel.alt}
                                fill
                                priority
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20 transition-opacity duration-500 group-hover:from-black/90" />

                        <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-10 pb-24 lg:pb-28 text-left text-white">
                            <span
                                className={`${raleway.className} spa-text text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#e6c77c] mb-2`}
                            >
                                {panel.subtitle}
                            </span>
                            <h3
                                className={`${ebGaramond.className} spa-text font-medium text-5xl xl:text-6xl text-white leading-none mb-3 drop-shadow-md`}
                            >
                                {panel.title}
                            </h3>
                            <p
                                className={`${raleway.className} spa-text text-base sm:text-lg text-white/90 leading-relaxed max-w-md`}
                            >
                                {panel.description}
                            </p>
                        </div>
                    </div>
                ))}

                {/* Button — centered at bottom, overlapping the images */}
                <div
                    ref={ctaRef}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
                    style={{ opacity: 0 }}
                >
                    <SecondaryButton content="Explore Wellness & Spa" destination="/wellness-spa" />
                </div>
            </div>
        </section>
    )
}

export default WellnessSpa
