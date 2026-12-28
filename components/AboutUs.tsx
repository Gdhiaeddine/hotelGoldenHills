'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, ebGaramond, raleway } from '../app/font'
import PrimaryButton from './PrimaryButton'

gsap.registerPlugin(ScrollTrigger)

const highlights = [
    {
        value: '4-Star',
        label: 'Refined Hospitality',
        detail: 'Warm, attentive service crafted around every guest.',
    },
    {
        value: 'Wellness',
        label: 'Spa & Thermal Rituals',
        detail: 'Sauna, jacuzzi, and traditional hammam for pure renewal.',
    },
    {
        value: 'Dining',
        label: 'Gastronomic & Italian',
        detail: 'Seasonal flavors served in elegant, sunlit spaces.',
    },
]

const AboutUs = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const eyebrowRef = useRef<HTMLDivElement>(null)
    const lineRef = useRef<HTMLDivElement>(null)
    const h1Ref = useRef<HTMLHeadingElement>(null)
    const h2Ref = useRef<HTMLHeadingElement>(null)
    const bodyRef = useRef<HTMLParagraphElement>(null)
    const statsRef = useRef<HTMLDivElement>(null)
    const btnRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const statCards = statsRef.current?.querySelectorAll('.about-stat') ?? []
            const allTargets = [
                eyebrowRef.current,
                lineRef.current,
                h1Ref.current,
                h2Ref.current,
                bodyRef.current,
                ...Array.from(statCards),
                btnRef.current,
            ]

            if (prefersReduced) {
                gsap.set(allTargets, { opacity: 1, clearProps: 'transform' })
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

            tl.fromTo(
                eyebrowRef.current,
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7 }
            )
                .fromTo(
                    lineRef.current,
                    { scaleX: 0, opacity: 0 },
                    { scaleX: 1, opacity: 1, duration: 0.75, ease: 'power2.inOut' },
                    '-=0.45'
                )
                .fromTo(
                    h1Ref.current,
                    { y: 36, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.95 },
                    '-=0.45'
                )
                .fromTo(
                    h2Ref.current,
                    { y: 26, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.85 },
                    '-=0.6'
                )
                .fromTo(
                    bodyRef.current,
                    { y: 22, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8 },
                    '-=0.55'
                )
                .fromTo(
                    statCards,
                    { y: 24, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.75, stagger: 0.12 },
                    '-=0.5'
                )
                .fromTo(
                    btnRef.current,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7 },
                    '-=0.4'
                )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="w-full py-24 sm:py-32 px-6 sm:px-10 bg-white flex flex-col items-center justify-center"
        >
            <div className="max-w-5xl w-full mx-auto flex flex-col items-center text-center">
                <div
                    ref={eyebrowRef}
                    className={`${raleway.className} text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c] mb-4`}
                    style={{ opacity: 0 }}
                >
                    Welcome to Golden Hills
                </div>

                <div
                    ref={lineRef}
                    className="w-20 h-px bg-[#C9A96E] mb-8 origin-center"
                    style={{ opacity: 0 }}
                />

                <div className={`${ebGaramond.className} flex flex-col gap-4 max-w-4xl mb-8`}>
                    <h2
                        ref={h1Ref}
                        className="text-4xl sm:text-5xl lg:text-6xl leading-[1.15] text-stone-900 font-medium"
                        style={{ opacity: 0 }}
                    >
                        The stay at Wellness &amp; Spa Hotel Golden Hills means enjoying every moment.
                    </h2>
                    <p
                        ref={h2Ref}
                        className="text-2xl sm:text-3xl lg:text-4xl text-stone-500 italic"
                        style={{ opacity: 0 }}
                    >
                        Relax. Find inspiration. Be fascinated.
                    </p>
                </div>

                <p
                    ref={bodyRef}
                    className={`${raleway.className} text-lg sm:text-xl text-stone-600 leading-relaxed max-w-3xl mb-14 font-normal`}
                    style={{ opacity: 0 }}
                >
                    Nestled in the heart of Sétif, Golden Hills blends timeless architectural elegance
                    with modern comfort. Whether you are visiting for a peaceful retreat, fine dining,
                    or a business gathering, every room, ritual, and table is thoughtfully prepared to
                    make your stay unforgettable.
                </p>

                <div
                    ref={statsRef}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full border-y border-stone-200 py-10 mb-12"
                >
                    {highlights.map((item) => (
                        <div
                            key={item.value}
                            className="about-stat flex flex-col items-center gap-2 px-4"
                            style={{ opacity: 0 }}
                        >
                            <span
                                className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-[#a8823c]`}
                            >
                                {item.value}
                            </span>
                            <h3
                                className={`${ebGaramond.className} text-xl sm:text-2xl font-medium text-stone-900`}
                            >
                                {item.label}
                            </h3>
                            <p
                                className={`${raleway.className} text-base text-stone-600 leading-relaxed max-w-xs`}
                            >
                                {item.detail}
                            </p>
                        </div>
                    ))}
                </div>

                <div ref={btnRef} style={{ opacity: 0 }}>
                    <PrimaryButton content="About Hotel" destination="/hotel" />
                </div>
            </div>
        </section>
    )
}

export default AboutUs
