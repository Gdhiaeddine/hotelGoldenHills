'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroSection from '@/components/HeroSection'
import FooterPages from '@/components/FooterPages'
import PrimaryButton from '@/components/PrimaryButton'
import HeaderContent from '@/components/HeaderContent'
import { cormorant, ebGaramond, raleway } from '../font'

gsap.registerPlugin(ScrollTrigger)

const GastroPageClient = () => {
    const pageRef = useRef<HTMLDivElement>(null)
    const heroImage = '/assets/gastro/gastro2.jpg'

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            if (prefersReduced) {
                gsap.set('.gastro-reveal, .gastro-img-card, .gastro-hairline', {
                    opacity: 1,
                    clearProps: 'transform,clipPath',
                })
                return
            }

            // Parallax showcase frames
            const parallaxFrames = pageRef.current?.querySelectorAll('.gastro-parallax-frame') ?? []
            parallaxFrames.forEach((frame) => {
                const inner = frame.querySelector('.gastro-parallax-inner')
                if (!inner) return
                gsap.fromTo(
                    inner,
                    { yPercent: -6, rotation: 2.5, scale: 1.1 },
                    {
                        yPercent: 6,
                        rotation: -2.5,
                        scale: 1.1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: frame,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.6,
                        },
                    }
                )
            })

            // Image clip-path + scale reveals
            const imgCards = pageRef.current?.querySelectorAll('.gastro-img-card') ?? []
            imgCards.forEach((card) => {
                const inner = card.querySelector('.gastro-img-inner')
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
                if (inner) {
                    tl.fromTo(
                        inner,
                        { scale: 1.12 },
                        { scale: 1.1, duration: 1.25, ease: 'power2.out' },
                        '<'
                    )
                    gsap.fromTo(
                        inner,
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

            // Editorial text block reveals
            const sections = pageRef.current?.querySelectorAll('.gastro-block') ?? []
            sections.forEach((block) => {
                const line = block.querySelector('.gastro-hairline')
                const reveals = block.querySelectorAll('.gastro-reveal')
                const tl = gsap.timeline({
                    defaults: { ease: 'power3.out' },
                    scrollTrigger: {
                        trigger: block,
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
                if (reveals.length) {
                    tl.fromTo(
                        reveals,
                        { y: 26, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 },
                        line ? '-=0.4' : 0
                    )
                }
            })
        }, pageRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef}>
            <HeroSection
                subTitle="Culinary Experience"
                title="Gastronomy"
                description="Our team of chefs prepare meals according to traditional recipes using fresh and seasonal ingredients."
                type="home"
                HeroSectionImage={heroImage}
                isButton={true}
                buttonContent="Explore"
                buttonDestination="#gastro"
            />

            <div id="gastro">
                {/* Intro Header */}
                <HeaderContent
                    subtitle="Gastronomic Experience"
                    title="Good food is an inseparable part of perfect relaxation, prepared with fresh seasonal ingredients from local producers."
                />

                {/* Full Parallax Image */}
                <section className="max-w-11/12 xl:max-w-6xl mx-auto pb-16 sm:pb-24">
                    <div className="gastro-parallax-frame relative h-[65vh] sm:h-[78vh] w-full overflow-hidden shadow-xl">
                        <div className="gastro-parallax-inner absolute -inset-y-14 inset-x-0 will-change-transform">
                            <Image
                                src={heroImage}
                                fill
                                alt="Restaurant Gastro"
                                className="object-cover object-center"
                            />
                        </div>
                    </div>
                </section>

                {/* Chef Philosophy */}
                <section className="gastro-block py-12 sm:py-20 px-6 flex flex-col gap-6 items-center justify-center text-center max-w-4xl mx-auto">
                    <span
                        className={`${raleway.className} gastro-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c]`}
                        style={{ opacity: 0 }}
                    >
                        Our Philosophy
                    </span>
                    <div
                        className="gastro-hairline w-20 h-px bg-[#C9A96E] origin-center"
                        style={{ opacity: 0 }}
                    />
                    <h2
                        className={`${cormorant.className} gastro-reveal font-semibold text-3xl sm:text-4xl lg:text-5xl text-stone-900 leading-snug`}
                        style={{ opacity: 0 }}
                    >
                        An integral part of relaxation and a perfect stay is exceptional gastronomy,
                        crafted daily from domestic and international cuisine.
                    </h2>
                    <p
                        className={`${raleway.className} gastro-reveal font-normal text-lg sm:text-xl text-stone-600 leading-relaxed max-w-3xl`}
                        style={{ opacity: 0 }}
                    >
                        Quality food begins with quality ingredients—so our kitchen focuses on
                        regional producers, growers, and farmers. Every dish is prepared with strict
                        respect for traditional recipes and techniques. Whether joining us for a
                        daily menu or a generous evening buffet, we look forward to welcoming you.
                    </p>
                </section>

                {/* Restaurant Section */}
                <section className="pt-10 sm:pt-16">
                    <HeaderContent
                        subtitle="Restaurant"
                        title="An exceptional gastronomic experience"
                    />

                    <div className="max-w-11/12 xl:max-w-6xl mx-auto pb-16 sm:pb-24">
                        <div className="gastro-parallax-frame relative h-[65vh] sm:h-[78vh] w-full overflow-hidden shadow-xl">
                            <div className="gastro-parallax-inner absolute -inset-y-14 inset-x-0 will-change-transform">
                                <Image
                                    src={heroImage}
                                    fill
                                    alt="Restaurant Golden Hills"
                                    className="object-cover object-center"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="gastro-block flex flex-col items-center py-8 sm:py-16">
                        <h2
                            className={`${cormorant.className} gastro-reveal text-4xl sm:text-5xl lg:text-6xl font-semibold text-stone-900 text-center px-6 mb-12`}
                            style={{ opacity: 0 }}
                        >
                            Exceptional gastronomy in beautiful spaces
                        </h2>

                        <div className="w-full max-w-7xl flex flex-col lg:flex-row justify-between items-center lg:items-start gap-12 lg:gap-16 px-6 sm:px-10 mx-auto">
                            {/* Images */}
                            <div className="w-full lg:flex-1 flex flex-col gap-6">
                                <div
                                    className="gastro-img-card relative w-full aspect-4/5 overflow-hidden shadow-lg"
                                    style={{ opacity: 0 }}
                                >
                                    <div className="gastro-img-inner absolute inset-0 will-change-transform">
                                        <Image
                                            src="/assets/gastro/gastro.jpg"
                                            fill
                                            alt="Golden Hills Restaurant"
                                            className="object-cover"
                                            quality={100}
                                            priority
                                        />
                                    </div>
                                </div>
                                <div
                                    className="gastro-img-card relative w-full aspect-4/5 overflow-hidden shadow-lg"
                                    style={{ opacity: 0 }}
                                >
                                    <div className="gastro-img-inner absolute inset-0 will-change-transform">
                                        <Image
                                            src="/assets/gastro/gastro3.jpg"
                                            fill
                                            alt="Golden Hills Dining Room"
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Sticky details */}
                            <div className="w-full lg:flex-1 lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
                                <div className="gastro-reveal py-8 border-b border-stone-300 w-full max-w-lg" style={{ opacity: 0 }}>
                                    <h3 className={`${ebGaramond.className} text-3xl sm:text-4xl font-medium text-stone-900 mb-3`}>
                                        Beautiful spaces
                                    </h3>
                                    <p className={`${raleway.className} text-base sm:text-lg text-stone-600 leading-relaxed`}>
                                        National and global culinary delights form the foundation of
                                        both our à la carte menu and the rich selection of our evening
                                        buffets.
                                    </p>
                                </div>

                                <div className="gastro-reveal py-8 w-full max-w-lg mb-4" style={{ opacity: 0 }}>
                                    <h3 className={`${ebGaramond.className} text-3xl sm:text-4xl font-medium text-stone-900 mb-3`}>
                                        Varied menu
                                    </h3>
                                    <p className={`${raleway.className} text-base sm:text-lg text-stone-600 leading-relaxed`}>
                                        Come and taste dishes from national and international cuisines
                                        prepared by our chef from fresh, seasonal ingredients sourced
                                        locally.
                                    </p>
                                </div>

                                <div className="gastro-reveal" style={{ opacity: 0 }}>
                                    <PrimaryButton content="Gastronomy" destination="/gastro/restaurant" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Cafeteria Section */}
                <section className="pt-16 sm:pt-24 pb-16 sm:pb-24">
                    <HeaderContent
                        subtitle="Cafeteria"
                        title="Stylish Lobby bar with a pleasant atmosphere"
                    />

                    <div className="max-w-11/12 xl:max-w-6xl mx-auto pb-16 sm:pb-24">
                        <div className="gastro-parallax-frame relative h-[65vh] sm:h-[78vh] w-full overflow-hidden shadow-xl">
                            <div className="gastro-parallax-inner absolute -inset-y-14 inset-x-0 will-change-transform">
                                <Image
                                    src="/assets/gastro/cafeteria2.jpg"
                                    alt="Cafeteria Golden Hills"
                                    fill
                                    className="object-cover object-center"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="gastro-block flex flex-col items-center py-8 sm:py-16">
                        <h2
                            className={`${cormorant.className} gastro-reveal text-4xl sm:text-5xl lg:text-6xl font-semibold text-stone-900 text-center px-6 mb-12`}
                            style={{ opacity: 0 }}
                        >
                            Artisan coffee &amp; pastries in a relaxed lounge
                        </h2>

                        <div className="w-full max-w-7xl flex flex-col-reverse lg:flex-row justify-between items-center lg:items-start gap-12 lg:gap-16 px-6 sm:px-10 mx-auto">
                            {/* Sticky details */}
                            <div className="w-full lg:flex-1 lg:sticky lg:top-0 lg:min-h-screen flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
                                <div className="gastro-reveal py-8 w-full max-w-lg mb-4" style={{ opacity: 0 }}>
                                    <span
                                        className={`${raleway.className} block text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#a8823c] mb-3`}
                                    >
                                        Lobby Lounge
                                    </span>
                                    <h3 className={`${ebGaramond.className} text-3xl sm:text-4xl font-medium text-stone-900 mb-3`}>
                                        Good choice for evening sitting
                                    </h3>
                                    <p className={`${raleway.className} text-base sm:text-lg text-stone-600 leading-relaxed`}>
                                        Relax in our lobby bar, where we prepare delicious coffee of
                                        the highest quality, refreshing drinks, and freshly baked
                                        cakes crafted daily just for you.
                                    </p>
                                </div>

                                <div className="gastro-reveal" style={{ opacity: 0 }}>
                                    <PrimaryButton content="More" destination="/gastro/cafeteria" />
                                </div>
                            </div>

                            {/* Images */}
                            <div className="w-full lg:flex-1 flex flex-col gap-6">
                                <div
                                    className="gastro-img-card relative w-full aspect-4/5 overflow-hidden shadow-lg"
                                    style={{ opacity: 0 }}
                                >
                                    <div className="gastro-img-inner absolute inset-0 will-change-transform">
                                        <Image
                                            src="/assets/gastro/cafeteria2.jpg"
                                            alt="Cafeteria interior"
                                            fill
                                            className="object-cover"
                                            quality={100}
                                            priority
                                        />
                                    </div>
                                </div>

                                <div
                                    className="gastro-img-card relative w-full aspect-4/5 overflow-hidden shadow-lg"
                                    style={{ opacity: 0 }}
                                >
                                    <div className="gastro-img-inner absolute inset-0 will-change-transform">
                                        <Image
                                            src="/assets/gastro/cafeteria1.jpg"
                                            alt="Cafeteria pastries and coffee"
                                            fill
                                            className="object-cover"
                                            quality={100}
                                            priority
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <FooterPages
                subtitle="Next"
                title="About hotel Golden Hills"
                imageSrc="/assets/homeHotel.jpg"
                ButtonDestination="/hotel"
            />
        </div>
    )
}

export default GastroPageClient
