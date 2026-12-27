'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, ebGaramond, raleway } from '../app/font'
import PrimaryButton from './PrimaryButton'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const accommodations = [
    {
        title: 'Rooms',
        subtitle: 'Refined Comfort & Calm',
        description:
            'Thoughtfully appointed rooms featuring plush bedding, warm lighting, climate control, and serene décor designed for effortless rest after a day in Sétif.',
        src: '/assets/rooms/RoomPresentation.jpg',
        alt: 'Rooms',
    },
    {
        title: 'Suite',
        subtitle: 'Elevated Space & Elegance',
        description:
            'Expansive suites offering separate living areas, signature furnishings, and refined amenities crafted for guests seeking timeless luxury and extra privacy.',
        src: '/assets/suites/SuitePresentation.jpg',
        alt: 'Suite',
    },
]

const Accommodation = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const headerRef = useRef<HTMLDivElement>(null)
    const btnRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const headerItems = headerRef.current?.querySelectorAll('.acc-header-item') ?? []
            const panels = sectionRef.current?.querySelectorAll('.acc-panel') ?? []
            const images = sectionRef.current?.querySelectorAll('.acc-image') ?? []
            const texts = sectionRef.current?.querySelectorAll('.acc-text') ?? []

            if (prefersReduced) {
                gsap.set(
                    [...Array.from(headerItems), ...Array.from(panels), ...Array.from(texts), btnRef.current],
                    { opacity: 1, clearProps: 'transform,clipPath' }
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
                    panels,
                    { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0 },
                    { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.0, stagger: 0.18 },
                    '-=0.35'
                )
                .fromTo(
                    images,
                    { scale: 1.1 },
                    { scale: 1, duration: 1.35, stagger: 0.18, ease: 'power2.out' },
                    '<'
                )
                .fromTo(
                    texts,
                    { y: 26, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 },
                    '-=0.8'
                )
                .fromTo(
                    btnRef.current,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.7 },
                    '-=0.4'
                )

            images.forEach((img) => {
                gsap.fromTo(
                    img,
                    { rotation: 2.5, yPercent: -4, scale: 1.1 },
                    {
                        rotation: -2.5,
                        yPercent: 4,
                        scale: 1.1,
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
        <section
            ref={sectionRef}
            className="w-full flex flex-col items-center justify-center gap-12 mx-auto max-w-11/12 py-20 sm:py-24"
        >
            {/* Section Header */}
            <div ref={headerRef} className="max-w-3xl text-center flex flex-col items-center gap-4 px-2">
                <span
                    className={`${raleway.className} acc-header-item text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c]`}
                    style={{ opacity: 0 }}
                >
                    Accommodation
                </span>
                <h2
                    className={`${cormorant.className} acc-header-item text-4xl sm:text-5xl lg:text-6xl font-semibold text-stone-900 leading-tight`}
                    style={{ opacity: 0 }}
                >
                    Sanctuaries Designed for Comfort
                </h2>
                <p
                    className={`${raleway.className} acc-header-item text-lg sm:text-xl text-stone-600 leading-relaxed max-w-2xl`}
                    style={{ opacity: 0 }}
                >
                    Choose between our serene guest rooms and generously proportioned suites—each
                    tailored with fine textures, natural light, and peaceful ambiance.
                </p>
            </div>

            {/* Two panels side by side */}
            <div className="flex flex-col gap-6 w-full lg:flex-row">
                {accommodations.map((item) => (
                    <div
                        key={item.title}
                        className="acc-panel group relative h-[70vh] sm:h-[78vh] w-full overflow-hidden"
                        style={{ opacity: 0 }}
                    >
                        <div className="acc-image absolute inset-0 will-change-transform">
                            <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20 transition-opacity duration-500 group-hover:from-black/85" />

                        <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12 text-left text-white">
                            <span
                                className={`${raleway.className} acc-text text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-[#e6c77c] mb-2`}
                            >
                                {item.subtitle}
                            </span>
                            <h3
                                className={`${ebGaramond.className} acc-text font-medium text-5xl sm:text-6xl lg:text-7xl leading-none mb-4 drop-shadow-md`}
                            >
                                {item.title}
                            </h3>
                            <p
                                className={`${raleway.className} acc-text text-base sm:text-lg text-white/90 leading-relaxed max-w-lg`}
                            >
                                {item.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div ref={btnRef} style={{ opacity: 0 }}>
                <PrimaryButton content="Accommodation" destination="/accommodation" />
            </div>
        </section>
    )
}

export default Accommodation
