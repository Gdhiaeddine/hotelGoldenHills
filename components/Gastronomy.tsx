'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, ebGaramond, raleway } from '../app/font'
import Image from 'next/image'
import PrimaryButton from './PrimaryButton'
import { Coffee, CookingPot, Utensils } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const Gastronomy = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const headingRef = useRef<HTMLDivElement>(null)
    const listRef = useRef<HTMLDivElement>(null)
    const btnRef = useRef<HTMLDivElement>(null)

    const gastronomy = [
        {
            icon: <Utensils size={26} />,
            title: 'Restaurant (Gastronomic & Italian)',
            description:
                'A refined restaurant offering gourmet creations and authentic Italian cuisine crafted with fresh seasonal ingredients in an elegant, candlelit setting.',
        },
        {
            icon: <Coffee size={26} />,
            title: 'Cafeteria & Lounge',
            description:
                'A welcoming cafeteria serving artisan coffees, refreshing drinks, savory snacks, and freshly baked pastries—ideal for relaxed conversations any time of day.',
        },
        {
            icon: <CookingPot size={26} />,
            title: 'Breakfast & Events Room',
            description:
                'A bright, airy dining hall designed for generous morning breakfast buffets as well as private celebrations and hosted gatherings with impeccable service.',
        },
    ]

    const images = [
        {
            path: '/assets/gastro/gastro2.jpg',
            alt: 'Restaurant',
        },
        {
            path: '/assets/gastro/cafeteria2.jpg',
            alt: 'Cafeteria',
        },
    ]

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const headingItems = headingRef.current?.querySelectorAll('.gastro-head-item') ?? []
            const imgCards = sectionRef.current?.querySelectorAll('.gastro-img-card') ?? []
            const imgInners = sectionRef.current?.querySelectorAll('.gastro-img-inner') ?? []
            const listItems = listRef.current?.querySelectorAll('.gastro-item') ?? []

            if (prefersReduced) {
                gsap.set(
                    [...Array.from(headingItems), ...Array.from(imgCards), ...Array.from(listItems), btnRef.current],
                    { opacity: 1, clearProps: 'transform,clipPath' }
                )
                return
            }

            gsap.fromTo(
                headingItems,
                { y: 28, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                    stagger: 0.1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: headingRef.current,
                        start: 'top 82%',
                        toggleActions: 'play none none none',
                    },
                }
            )

            imgCards.forEach((card, i) => {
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
                    { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 0.95, ease: 'power3.out' }
                )
                if (imgInners[i]) {
                    tl.fromTo(
                        imgInners[i],
                        { scale: 1.1 },
                        { scale: 1.08, duration: 1.25, ease: 'power2.out' },
                        '<'
                    )
                    gsap.fromTo(
                        imgInners[i],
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

            gsap.fromTo(
                listItems,
                { x: 26, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: listRef.current,
                        start: 'top 78%',
                        toggleActions: 'play none none none',
                    },
                }
            )

            gsap.fromTo(
                btnRef.current,
                { y: 20, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.75,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: btnRef.current,
                        start: 'top 90%',
                        toggleActions: 'play none none none',
                    },
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className="w-full py-20 sm:py-24 flex flex-col gap-12 items-center">
            <div ref={headingRef} className="max-w-4xl text-center px-6 flex flex-col items-center gap-4">
                <span
                    className={`${raleway.className} gastro-head-item text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c]`}
                    style={{ opacity: 0 }}
                >
                    Culinary Experience
                </span>
                <h2
                    className={`${cormorant.className} gastro-head-item text-4xl sm:text-5xl lg:text-6xl font-semibold text-stone-900 leading-tight`}
                    style={{ opacity: 0 }}
                >
                    Exceptional gastronomy in beautiful spaces
                </h2>
                <p
                    className={`${raleway.className} gastro-head-item text-lg sm:text-xl text-stone-600 leading-relaxed max-w-2xl`}
                    style={{ opacity: 0 }}
                >
                    From leisurely morning buffets to refined Italian dinners, every dining venue
                    at Golden Hills celebrates flavor, freshness, and atmosphere.
                </p>
            </div>

            <div className="w-full max-w-7xl flex flex-col justify-between items-center gap-12 lg:gap-16 px-6 sm:px-10 pt-4 pb-4 mx-auto lg:flex-row lg:items-start">
                {/* Images — scrolls normally */}
                <div className="flex-1 flex flex-col gap-6 w-full">
                    {images.map((image, index) => (
                        <div
                            className="gastro-img-card relative w-full overflow-hidden"
                            style={{ aspectRatio: '4/5', opacity: 0 }}
                            key={index}
                        >
                            <div className="gastro-img-inner absolute inset-0 will-change-transform">
                                <Image
                                    src={image.path}
                                    fill
                                    alt={image.alt}
                                    className="w-full object-cover"
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Items list — sticks while images scroll */}
                <div
                    ref={listRef}
                    className="flex-1 lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center text-left w-full"
                >
                    {gastronomy.map((gastro, index) => (
                        <div
                            key={index}
                            className="gastro-item py-8 sm:py-10 border-b border-stone-300 flex items-start gap-5 sm:gap-6"
                            style={{ opacity: 0 }}
                        >
                            <div className="w-12 h-12 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-[#a8823c] shrink-0 mt-1">
                                {gastro.icon}
                            </div>
                            <div className="flex flex-col gap-2">
                                <h3 className={`${ebGaramond.className} text-2xl sm:text-3xl font-medium text-stone-900 leading-snug`}>
                                    {gastro.title}
                                </h3>
                                <p className={`${raleway.className} text-base sm:text-lg text-stone-600 leading-relaxed`}>
                                    {gastro.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div ref={btnRef} style={{ opacity: 0 }}>
                <PrimaryButton content="Gastronomy" destination="/gastro" />
            </div>
        </section>
    )
}

export default Gastronomy
