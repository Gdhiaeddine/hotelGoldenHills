'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

type ImageType = {
    name?: string
    alt?: string
    path: string
}

const Gallery = ({ images }: { images?: ImageType[] }) => {
    const gridRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const cards = gridRef.current?.querySelectorAll('.gallery-card') ?? []
            const inners = gridRef.current?.querySelectorAll('.gallery-inner') ?? []
            if (!cards.length) return

            if (prefersReduced) {
                gsap.set(cards, { opacity: 1, clearProps: 'transform,clipPath' })
                return
            }

            cards.forEach((card, i) => {
                gsap.fromTo(
                    card,
                    { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0 },
                    {
                        clipPath: 'inset(0% 0% 0% 0%)',
                        opacity: 1,
                        duration: 0.9,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
                            toggleActions: 'play none none none',
                        },
                    }
                )

                if (inners[i]) {
                    gsap.fromTo(
                        inners[i],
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
        }, gridRef)

        return () => ctx.revert()
    }, [])

    return (
        <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto px-4 sm:px-6 pb-20"
        >
            {images?.map((image, index) => (
                <div
                    key={index}
                    className="gallery-card group relative h-80 sm:h-96 overflow-hidden shadow-lg"
                    style={{ opacity: 0 }}
                >
                    <div className="gallery-inner absolute inset-0 will-change-transform">
                        <Image
                            src={image.path}
                            alt={image.name || image.alt || 'Golden Hills Gallery'}
                            fill
                            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Gallery
