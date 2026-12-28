'use client'

import Image from 'next/image'
import { cormorant, raleway } from '../app/font'
import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const images = [
    '/assets/hotelOutside.jpg',
    '/assets/RoomFloor.webp',
]

const AUTOPLAY_INTERVAL = 4000

const hotelFeatures = [
    {
        title: 'Favorite hotel',
        detail: 'Trusted by travelers for consistent elegance and genuine warmth.',
    },
    {
        title: 'An oasis of relaxation',
        detail: 'Calm interiors and a serene spa designed for true rest.',
    },
    {
        title: 'An exceptional experience',
        detail: 'Attentive hospitality tailored to both leisure and business stays.',
    },
    {
        title: 'Varied program',
        detail: 'Dining, wellness, and curated spaces for memorable moments.',
    },
    {
        title: 'In the heart of Sétif',
        detail: 'Ideally located with effortless access to the city and beyond.',
    },
]

const HotelFeatures = () => {
    const sectionRef = useRef<HTMLDivElement>(null)
    const frameRef = useRef<HTMLDivElement>(null)
    const parallaxRef = useRef<HTMLDivElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)

    const [current, setCurrent] = useState(0)
    const [nextIdx, setNextIdx] = useState<number | null>(null)
    const [phase, setPhase] = useState<'idle' | 'prepare' | 'slide'>('idle')
    const busyRef = useRef(false)

    const goNext = useCallback(() => {
        if (busyRef.current) return
        busyRef.current = true

        const next = (current + 1) % images.length
        setNextIdx(next)
        setPhase('prepare')

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setPhase('slide')
            })
        })

        setTimeout(() => {
            setCurrent(next)
            setNextIdx(null)
            setPhase('idle')
            busyRef.current = false
        }, 600)
    }, [current])

    useEffect(() => {
        const timer = setInterval(goNext, AUTOPLAY_INTERVAL)
        return () => clearInterval(timer)
    }, [goNext])

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const items = cardRef.current?.querySelectorAll('.feature-item') ?? []

            if (prefersReduced) {
                gsap.set([frameRef.current, cardRef.current, ...Array.from(items)], {
                    opacity: 1,
                    clearProps: 'transform,clipPath',
                })
                return
            }

            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 75%',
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
                    items,
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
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

    const isSliding = phase === 'slide'
    const currentX = isSliding ? '-100%' : '0%'
    const nextX = phase === 'prepare' ? '100%' : '0%'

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
                <div
                    ref={parallaxRef}
                    className="absolute -inset-y-12 inset-x-0 will-change-transform"
                >
                    {/* Current image */}
                    <div
                        className="absolute inset-0"
                        style={{
                            transform: `translateX(${currentX})`,
                            transition: isSliding ? 'transform 600ms ease-in-out' : 'none',
                        }}
                    >
                        <Image
                            src={images[current]}
                            alt={`Golden Hills view ${current + 1}`}
                            fill
                            className="object-cover object-center"
                            priority
                        />
                    </div>

                    {/* Next image */}
                    {nextIdx !== null && (
                        <div
                            className="absolute inset-0"
                            style={{
                                transform: `translateX(${nextX})`,
                                transition: isSliding ? 'transform 600ms ease-in-out' : 'none',
                            }}
                        >
                            <Image
                                src={images[nextIdx]}
                                alt={`Golden Hills view ${nextIdx + 1}`}
                                fill
                                className="object-cover object-center"
                            />
                        </div>
                    )}
                </div>

                {/* Subtle dark scrim for contrast */}
                <div className="absolute inset-0 bg-black/35 pointer-events-none" />

                {/* Content Card */}
                <div
                    ref={cardRef}
                    className="relative z-10 bg-white/95 backdrop-blur-sm p-3 sm:p-5 shadow-2xl max-w-3xl w-full"
                    style={{ opacity: 0 }}
                >
                    <div className="border border-[#C9A96E]/60 px-6 sm:px-12 py-10 sm:py-12">
                        <p
                            className={`${raleway.className} text-center text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#a8823c] mb-3`}
                        >
                            Why Choose Us
                        </p>
                        <h2
                            className={`${cormorant.className} text-center text-4xl sm:text-5xl font-semibold text-stone-900 mb-8`}
                        >
                            The Golden Hills Promise
                        </h2>

                        <div className="flex flex-col divide-y divide-stone-200">
                            {hotelFeatures.map((feature, index) => (
                                <div
                                    key={index}
                                    className="feature-item py-4 flex items-start gap-4 text-left"
                                >
                                    <span className="mt-1 w-7 h-7 rounded-full bg-[#C9A96E]/15 flex items-center justify-center shrink-0">
                                        <Check size={15} className="text-[#a8823c]" />
                                    </span>
                                    <div>
                                        <h3
                                            className={`${cormorant.className} text-2xl sm:text-[26px] font-semibold text-stone-900 leading-tight`}
                                        >
                                            {feature.title}
                                        </h3>
                                        <p
                                            className={`${raleway.className} text-base sm:text-lg text-stone-600 leading-relaxed mt-0.5`}
                                        >
                                            {feature.detail}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HotelFeatures
