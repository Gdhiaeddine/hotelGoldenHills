'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PrimaryButton from '../PrimaryButton'
import { cormorant, raleway } from '@/app/font'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const RoomTypeCard = ({
    imagePath,
    imageAlt,
    AccommodationType,
    AccommodationDescription,
    BtnContent,
    BtnPath,
}: {
    imagePath: string
    imageAlt: string
    AccommodationType: string
    AccommodationDescription: string
    BtnContent: string
    BtnPath: string
}) => {
    const frameRef = useRef<HTMLDivElement>(null)
    const parallaxRef = useRef<HTMLDivElement>(null)
    const cardRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const reveals = cardRef.current?.querySelectorAll('.rtc-reveal') ?? []

            if (prefersReduced) {
                gsap.set([frameRef.current, cardRef.current, ...Array.from(reveals)], {
                    opacity: 1,
                    clearProps: 'transform',
                })
                return
            }

            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                scrollTrigger: {
                    trigger: frameRef.current,
                    start: 'top 78%',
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
                    { y: 38, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.85 },
                    '-=0.55'
                )
                .fromTo(
                    reveals,
                    { y: 16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.65, stagger: 0.1 },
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
        }, frameRef)

        return () => ctx.revert()
    }, [])

    return (
        <div
            ref={frameRef}
            className="relative min-h-[75vh] sm:min-h-[80vh] w-full overflow-hidden flex items-center justify-center py-12 px-4 sm:px-8 shadow-xl"
            style={{ opacity: 0 }}
        >
            {/* Parallax Background Image */}
            <div
                ref={parallaxRef}
                className="absolute -inset-y-12 inset-x-0 will-change-transform"
            >
                <Image
                    src={imagePath}
                    alt={imageAlt}
                    fill
                    className="object-cover object-center"
                    priority
                />
            </div>

            {/* Subtle dark scrim for contrast */}
            <div className="absolute inset-0 bg-black/30 pointer-events-none" />

            {/* Overlay Content */}
            <div
                ref={cardRef}
                className="relative z-10 bg-white/95 backdrop-blur-sm p-3 sm:p-5 w-full max-w-xl shadow-2xl"
                style={{ opacity: 0 }}
            >
                <div className="border border-[#C9A96E]/60 px-6 sm:px-10 py-10 sm:py-12 text-center flex flex-col items-center gap-4">
                    <span
                        className={`${raleway.className} rtc-reveal text-xs font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}
                    >
                        Golden Hills Collection
                    </span>
                    <h2
                        className={`${cormorant.className} rtc-reveal text-4xl sm:text-5xl font-semibold text-stone-900`}
                    >
                        {AccommodationType}
                    </h2>
                    <p
                        className={`${raleway.className} rtc-reveal text-base sm:text-lg text-stone-600 leading-relaxed max-w-md mb-2`}
                    >
                        {AccommodationDescription}
                    </p>
                    <div className="rtc-reveal inline-block pt-1">
                        <PrimaryButton content={BtnContent} destination={BtnPath} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RoomTypeCard
