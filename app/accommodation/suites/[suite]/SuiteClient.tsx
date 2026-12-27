'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check } from 'lucide-react'
import Image from 'next/image'
import { cormorant, raleway } from '@/app/font'
import RoomDetails from '@/components/accommodation/RoomDetails'
import BookingInformation from '@/components/BookingInformation'
import FooterPages from '@/components/FooterPages'
import HeaderContent from '@/components/HeaderContent'
import HeroSection from '@/components/HeroSection'
import { Suite } from '@/data/rooms'

gsap.registerPlugin(ScrollTrigger)

const SuiteClient = ({ suite }: { suite: Suite }) => {
    const pageRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const reveals = pageRef.current?.querySelectorAll('.detail-reveal') ?? []
            const imgCards = pageRef.current?.querySelectorAll('.detail-img-card') ?? []

            if (prefersReduced) {
                gsap.set([...Array.from(reveals), ...Array.from(imgCards)], {
                    opacity: 1,
                    clearProps: 'transform,clipPath',
                })
                return
            }

            if (reveals.length) {
                gsap.fromTo(
                    reveals,
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.75,
                        stagger: 0.08,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: '#details',
                            start: 'top 80%',
                            toggleActions: 'play none none none',
                        },
                    }
                )
            }

            imgCards.forEach((card) => {
                const inner = card.querySelector('.detail-img-inner')
                gsap.fromTo(
                    card,
                    { clipPath: 'inset(8% 0% 0% 0%)', opacity: 0 },
                    {
                        clipPath: 'inset(0% 0% 0% 0%)',
                        opacity: 1,
                        duration: 0.95,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 82%',
                            toggleActions: 'play none none none',
                        },
                    }
                )
                if (inner) {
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
        }, pageRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef} className="min-h-screen">
            <HeroSection
                subTitle="Signature Suite"
                title={suite.name}
                description={suite.description}
                type="home"
                HeroSectionImage={suite.images[0].path}
                isButton={true}
                buttonContent="View Details"
                buttonDestination="#details"
            />

            <HeaderContent
                subtitle="Suites"
                title="Comfortably furnished renovated suite with generous living space and refined amenities."
            />

            {/* Main Split Section */}
            <section
                id="details"
                className="w-full max-w-7xl mx-auto px-6 sm:px-10 py-10 sm:py-16 flex flex-col lg:flex-row items-start gap-12 lg:gap-16 scroll-mt-24"
            >
                <div className="flex-1 flex flex-col gap-10">
                    {/* About */}
                    <div className="detail-reveal flex flex-col gap-4" style={{ opacity: 0 }}>
                        <span className={`${raleway.className} text-xs font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}>
                            Overview
                        </span>
                        <h2 className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-stone-900`}>
                            About accommodation
                        </h2>
                        <div className="w-12 h-px bg-[#C9A96E]" />
                        <div className="flex flex-col gap-3">
                            {suite.about.map((about, index) => (
                                <p
                                    key={index}
                                    className={`${raleway.className} text-base sm:text-lg text-stone-600 leading-relaxed`}
                                >
                                    {about}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Information */}
                    <div className="detail-reveal flex flex-col gap-4 border-t border-stone-200 pt-8" style={{ opacity: 0 }}>
                        <h2 className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-stone-900`}>
                            Information
                        </h2>
                        <ul className="flex flex-col gap-2.5">
                            {suite.information.map((info, index) => (
                                <li
                                    key={index}
                                    className={`${raleway.className} flex items-start gap-3 text-base sm:text-lg text-stone-600 leading-relaxed`}
                                >
                                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-[#C9A96E] shrink-0" />
                                    <span>{info}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Equipment */}
                    <div className="detail-reveal flex flex-col gap-4 border-t border-stone-200 pt-8" style={{ opacity: 0 }}>
                        <h2 className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-stone-900`}>
                            Equipment &amp; Amenities
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            {suite.equipements.map((equipment, index) => (
                                <div
                                    key={index}
                                    className={`${raleway.className} flex items-center gap-3 text-base text-stone-700`}
                                >
                                    <span className="w-7 h-7 rounded-full bg-[#C9A96E]/15 flex items-center justify-center shrink-0">
                                        <Check size={14} className="text-[#a8823c]" />
                                    </span>
                                    <span>{equipment.name}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <RoomDetails room={suite} />
            </section>

            {/* Gallery */}
            <section className="py-12 sm:py-20">
                <HeaderContent subtitle="Gallery" title={suite.type} />
                <div className="flex flex-col items-center gap-8 max-w-5xl mx-auto px-4 sm:px-6">
                    {suite.images.map((image, index) => (
                        <div
                            key={index}
                            className="detail-img-card relative w-full h-[50vh] sm:h-[70vh] overflow-hidden shadow-xl"
                            style={{ opacity: 0 }}
                        >
                            <div className="detail-img-inner absolute inset-0 will-change-transform">
                                <Image
                                    src={image.path}
                                    alt={image.alt}
                                    fill
                                    className="object-cover object-center"
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <BookingInformation />
            <FooterPages
                subtitle="Explore More"
                title="Discover all rooms & suites"
                buttonContent="View Collection"
                ButtonDestination="/accommodation"
            />
        </div>
    )
}

export default SuiteClient
