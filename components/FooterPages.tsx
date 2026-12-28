'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, raleway } from '@/app/font'
import SecondaryButton from './SecondaryButton'

gsap.registerPlugin(ScrollTrigger)

const FooterPages = ({
    subtitle,
    title,
    imageSrc,
    ButtonDestination,
    buttonContent,
}: {
    subtitle?: string
    title: string
    imageSrc?: string
    ButtonDestination?: string
    buttonContent?: string
}) => {
    const containerRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const imageRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const lines = contentRef.current?.querySelectorAll('.fp-hairline') ?? []
            const reveals = contentRef.current?.querySelectorAll('.fp-reveal') ?? []

            if (prefersReduced) {
                gsap.set([...Array.from(lines), ...Array.from(reveals)], {
                    opacity: 1,
                    clearProps: 'transform',
                })
                return
            }

            if (imageRef.current) {
                gsap.fromTo(
                    imageRef.current,
                    { yPercent: -8, rotation: 2.5, scale: 1.12 },
                    {
                        yPercent: 8,
                        rotation: -2.5,
                        scale: 1.12,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: containerRef.current,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.6,
                        },
                    }
                )
            }

            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 78%',
                    toggleActions: 'play none none none',
                },
            })

            if (lines.length) {
                tl.fromTo(
                    lines,
                    { scaleX: 0, opacity: 0 },
                    { scaleX: 1, opacity: 1, duration: 0.75, ease: 'power2.inOut' }
                )
            }

            if (reveals.length) {
                tl.fromTo(
                    reveals,
                    { y: 26, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 },
                    lineExists(lines.length)
                )
            }
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className="relative h-[62vh] sm:h-[68vh] w-full text-white flex flex-col justify-center items-center overflow-hidden border-t border-[#C9A96E]/35 bg-[#0d0b08]"
        >
            <div ref={imageRef} className="absolute -inset-y-14 inset-x-0 will-change-transform">
                <Image
                    src={imageSrc ?? '/assets/suites/SuiteSenior.jpg'}
                    alt={title}
                    fill
                    className="object-cover object-center"
                    priority
                />
            </div>

            {/* Layered luxury gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75 pointer-events-none" />

            <div
                ref={contentRef}
                className="relative z-10 flex flex-col gap-5 sm:gap-6 justify-center items-center text-center px-6 max-w-4xl"
            >
                {subtitle && (
                    <div className="flex items-center justify-center gap-4">
                        <span
                            className="fp-hairline h-px w-8 sm:w-14 bg-[#d4af37]/80 origin-right"
                            style={{ opacity: 0 }}
                        />
                        <h2
                            className={`${raleway.className} fp-reveal uppercase text-xs sm:text-sm font-semibold tracking-[0.28em] text-[#e6c77c]`}
                            style={{ opacity: 0 }}
                        >
                            {subtitle}
                        </h2>
                        <span
                            className="fp-hairline h-px w-8 sm:w-14 bg-[#d4af37]/80 origin-left"
                            style={{ opacity: 0 }}
                        />
                    </div>
                )}

                <h1
                    className={`${cormorant.className} fp-reveal font-semibold text-4xl sm:text-5xl lg:text-6xl leading-[1.12] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]`}
                    style={{ opacity: 0 }}
                >
                    {title}
                </h1>

                <div className="fp-reveal pt-2" style={{ opacity: 0 }}>
                    <SecondaryButton
                        content={buttonContent ?? 'More'}
                        destination={ButtonDestination ?? '#'}
                    />
                </div>
            </div>
        </section>
    )
}

function lineExists(count: number) {
    return count ? '-=0.45' : 0
}

export default FooterPages
