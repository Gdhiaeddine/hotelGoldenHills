'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, ebGaramond, raleway } from '@/app/font'

gsap.registerPlugin(ScrollTrigger)

const HeaderContent = ({
    subtitle,
    title,
    description,
    isLong,
}: {
    subtitle?: string
    title?: string
    description?: string
    isLong?: boolean
}) => {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const line = containerRef.current?.querySelector('.hc-hairline')
            const items = containerRef.current?.querySelectorAll('.hc-item') ?? []

            if (prefersReduced) {
                gsap.set([line, ...Array.from(items)].filter(Boolean), {
                    opacity: 1,
                    clearProps: 'transform',
                })
                return
            }

            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'top 80%',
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

            if (items.length) {
                tl.fromTo(
                    items,
                    { y: 28, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 },
                    line ? '-=0.4' : 0
                )
            }
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div
            ref={containerRef}
            className={`w-full py-12 sm:py-16 px-4 flex flex-col gap-5 items-center justify-center text-center mx-auto ${
                isLong ? 'max-w-5xl' : 'max-w-3xl'
            }`}
        >
            {subtitle && (
                <h2
                    style={{ opacity: 0 }}
                    className={`${raleway.className} hc-item text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c]`}
                >
                    {subtitle}
                </h2>
            )}
            <div
                style={{ opacity: 0 }}
                className="hc-hairline w-20 h-px bg-[#C9A96E] origin-center"
            />
            {title && (
                <h1
                    style={{ opacity: 0 }}
                    className={`${cormorant.className} hc-item text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 leading-tight`}
                >
                    {title}
                </h1>
            )}
            {description && (
                <p
                    style={{ opacity: 0 }}
                    className={`${ebGaramond.className} hc-item text-lg sm:text-xl text-stone-600 leading-relaxed max-w-2xl`}
                >
                    {description}
                </p>
            )}
        </div>
    )
}

export default HeaderContent
