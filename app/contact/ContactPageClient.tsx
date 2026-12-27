'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import HeroSection from '@/components/HeroSection'
import ContactForm from '@/components/contact/ContactForm'
import PrimaryButton from '@/components/PrimaryButton'
import BookingInformation from '@/components/BookingInformation'
import FooterPages from '@/components/FooterPages'
import { cormorant, raleway } from '../font'

gsap.registerPlugin(ScrollTrigger)

const ContactPageClient = () => {
    const pageRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const addrItems = pageRef.current?.querySelectorAll('.contact-reveal') ?? []
            const imgCard = pageRef.current?.querySelector('.contact-img-card')
            const imgInner = pageRef.current?.querySelector('.contact-img-inner')

            if (prefersReduced) {
                gsap.set([...Array.from(addrItems), imgCard].filter(Boolean), {
                    opacity: 1,
                    clearProps: 'transform,clipPath',
                })
                return
            }

            const tl = gsap.timeline({
                defaults: { ease: 'power3.out' },
                scrollTrigger: {
                    trigger: '#contact-address',
                    start: 'top 78%',
                    toggleActions: 'play none none none',
                },
            })

            if (addrItems.length) {
                tl.fromTo(
                    addrItems,
                    { y: 26, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.85, stagger: 0.12 }
                )
            }
            if (imgCard) {
                tl.fromTo(
                    imgCard,
                    { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0 },
                    { clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, duration: 1.0 },
                    '-=0.55'
                )
            }
            if (imgInner) {
                tl.fromTo(imgInner, { scale: 1.12 }, { scale: 1.1, duration: 1.3, ease: 'power2.out' }, '<')
                gsap.fromTo(
                    imgInner,
                    { rotation: 2.5, yPercent: -4, scale: 1.1 },
                    {
                        rotation: -2.5,
                        yPercent: 4,
                        scale: 1.1,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: imgCard,
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 0.6,
                        },
                    }
                )
            }
        }, pageRef)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={pageRef}>
            <HeroSection
                subTitle="Reach Out to Us"
                title="Contact"
                description="Would you like to find out how to get to us or have a question to ask? Call us or e-mail us—here is all the contact information you need."
                type="home"
                HeroSectionImage="/assets/HotelReception2.jpg"
                isButton={true}
                buttonContent="Contact Details"
                buttonDestination="#contact-address"
            />

            {/* Address Showcase */}
            <section
                id="contact-address"
                className="w-full max-w-6xl mx-auto py-20 sm:py-28 px-6 sm:px-10 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16"
            >
                <div className="flex-1 flex flex-col items-center lg:items-start gap-5 text-center lg:text-left">
                    <span
                        className={`${raleway.className} contact-reveal text-xs sm:text-sm font-semibold uppercase tracking-[0.28em] text-[#a8823c]`}
                        style={{ opacity: 0 }}
                    >
                        Address
                    </span>
                    <div
                        className="contact-reveal w-20 h-px bg-[#C9A96E]"
                        style={{ opacity: 0 }}
                    />
                    <h2
                        className={`${cormorant.className} contact-reveal font-semibold text-4xl sm:text-5xl lg:text-6xl text-stone-900 leading-tight`}
                        style={{ opacity: 0 }}
                    >
                        Golden Hills Hotel &amp; Spa
                    </h2>
                    <p
                        className={`${raleway.className} contact-reveal text-lg sm:text-xl text-stone-600 leading-relaxed max-w-md`}
                        style={{ opacity: 0 }}
                    >
                        Rue Champs d&apos;Azur, Sétif — Algeria
                    </p>
                    <div className="contact-reveal pt-2" style={{ opacity: 0 }}>
                        <PrimaryButton content="Call or Write" destination="#contactInformation" />
                    </div>
                </div>

                <div className="w-full lg:flex-1">
                    <div
                        className="contact-img-card relative w-full aspect-4/5 overflow-hidden shadow-xl"
                        style={{ opacity: 0 }}
                    >
                        <div className="contact-img-inner absolute inset-0 will-change-transform">
                            <Image
                                src="/assets/HotelOutsideNew.jpg"
                                fill
                                alt="Hotel Golden Hills exterior"
                                className="object-cover object-center"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <BookingInformation />
            <ContactForm />
            <FooterPages
                subtitle="Reservation"
                title="Find your room"
                ButtonDestination="/accommodation"
            />
        </div>
    )
}

export default ContactPageClient
