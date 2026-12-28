'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, ebGaramond, raleway } from '@/app/font'

gsap.registerPlugin(ScrollTrigger)

const SpaIntro = () => {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const line = containerRef.current?.querySelector('.spa-intro-line')
            const items = containerRef.current?.querySelectorAll('.spa-intro-item') ?? []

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

            tl.fromTo(
                items,
                { y: 28, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9, stagger: 0.14 },
                line ? '-=0.45' : 0
            )
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            id="spa-intro"
            ref={containerRef}
            className="w-full py-24 sm:py-32 px-6 flex flex-col gap-6 items-center justify-center text-center"
        >
            <span
                style={{ opacity: 0 }}
                className={`${raleway.className} spa-intro-item text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c]`}
            >
                Explore
            </span>
            <div
                style={{ opacity: 0 }}
                className="spa-intro-line w-20 h-px bg-[#C9A96E] origin-center"
            />
            <h2
                style={{ opacity: 0 }}
                className={`${cormorant.className} spa-intro-item font-semibold max-w-4xl text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-[1.15]`}
            >
                Far from everyday life, hustle, and stress, we create magical moments of peace and relaxation.
            </h2>
            <p
                style={{ opacity: 0 }}
                className={`${ebGaramond.className} spa-intro-item font-normal max-w-3xl text-xl sm:text-2xl text-stone-600 leading-relaxed`}
            >
                We take care of your body, stimulate your senses, and calm your mind. Inspired by
                soothing thermal rituals rich in restorative warmth, our Wellness &amp; Spa has
                become synonymous with deep relaxation, renewal, and lasting well-being.
            </p>
        </section>
    )
}

export default SpaIntro
