'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { format } from 'date-fns'
import { BedDouble, CalendarIcon, Moon, Users } from 'lucide-react'
import HeaderContent from '@/components/HeaderContent'
import HeroSection, { Step1Data } from '@/components/HeroSection'
import RoomCard from '@/components/booking/RoomCard'
import SuiteCard from '@/components/booking/SuiteCard'
import FooterPages from '@/components/FooterPages'
import { rooms, suites } from '@/data/rooms'
import { cormorant, raleway } from '../font'

gsap.registerPlugin(ScrollTrigger)

export type SearchData = {
    nbPrsn: string
    nbRooms: string
    dateRange: {
        from: Date
        to: Date
    }
}

function createInitialSearch(searchParams: ReturnType<typeof useSearchParams>): SearchData {
    const nbPrsn = searchParams.get('nbPrsn')
    const nbRooms = searchParams.get('nbRooms')
    const from = searchParams.get('from')
    const to = searchParams.get('to')

    if (nbPrsn && nbRooms && from && to) {
        const fromDate = new Date(from)
        const toDate = new Date(to)
        if (!Number.isNaN(fromDate.getTime()) && !Number.isNaN(toDate.getTime())) {
            return {
                nbPrsn,
                nbRooms,
                dateRange: { from: fromDate, to: toDate },
            }
        }
    }

    const today = new Date()
    const tomorrow = new Date(today)
    tomorrow.setDate(today.getDate() + 1)

    return {
        nbPrsn: '2',
        nbRooms: '1',
        dateRange: {
            from: today,
            to: tomorrow,
        },
    }
}

const BookingPageContent = () => {
    const searchParams = useSearchParams()
    const [search, setSearch] = useState<SearchData>(() => createInitialSearch(searchParams))
    const resultsRef = useRef<HTMLDivElement>(null)
    const hasAutoScrolled = useRef(false)

    // Auto-scroll to results when arriving from home page search
    useEffect(() => {
        if (hasAutoScrolled.current) return
        if (
            searchParams.get('nbPrsn') &&
            searchParams.get('nbRooms') &&
            searchParams.get('from') &&
            searchParams.get('to')
        ) {
            hasAutoScrolled.current = true
            const timer = setTimeout(() => {
                resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }, 350)
            return () => clearTimeout(timer)
        }
    }, [searchParams])

    // GSAP staggered card reveals
    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const cards = resultsRef.current?.querySelectorAll('.booking-card') ?? []
            if (!cards.length) return

            if (prefersReduced) {
                gsap.set(cards, { opacity: 1, clearProps: 'transform' })
                return
            }

            cards.forEach((card) => {
                gsap.fromTo(
                    card,
                    { y: 28, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.75,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 88%',
                            toggleActions: 'play none none none',
                        },
                    }
                )
            })
        }, resultsRef)

        return () => ctx.revert()
    }, [])

    const nights =
        search?.dateRange?.from && search?.dateRange?.to
            ? Math.max(
                  1,
                  Math.ceil(
                      (search.dateRange.to.getTime() - search.dateRange.from.getTime()) /
                          (1000 * 60 * 60 * 24)
                  )
              )
            : 1

    const roomCount = Math.max(1, parseInt(search?.nbRooms || '1', 10) || 1)
    const guestCount = Math.max(1, parseInt(search?.nbPrsn || '1', 10) || 1)

    const handleSearch = (data: Step1Data) => {
        setSearch({
            nbPrsn: data.nbPrsn,
            nbRooms: data.nbRooms,
            dateRange: data.dateRange,
        })
        setTimeout(() => {
            resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }, 100)
    }

    return (
        <div>
            <HeroSection
                subTitle="Online Reservations"
                title="Booking"
                description="Select your dates and discover our refined guest rooms and signature suites."
                type="home"
                isForm={true}
                onSearch={handleSearch}
                HeroSectionImage="/assets/RoomFloor.webp"
            />

            <div className="bg-[#faf8f4]/70">
                <HeaderContent
                    subtitle="Best Rate Guaranteed"
                    title="Select your room and preferred stay"
                    description="All reservations include breakfast access and complimentary use of our Wellness & Spa facilities."
                />

                {/* Active Search Summary Bar */}
                <div ref={resultsRef} className="w-full max-w-6xl mx-auto px-4 sm:px-6 pb-24 scroll-mt-24">
                    <div className="mb-12 bg-white border border-[#C9A96E]/45 shadow-md p-2.5 sm:p-3">
                        <div className="border border-stone-200 px-5 py-4 flex flex-wrap items-center justify-center sm:justify-between gap-4 sm:gap-6">
                            <div className="flex items-center gap-3">
                                <span className="w-9 h-9 rounded-full bg-[#C9A96E]/15 flex items-center justify-center text-[#a8823c] shrink-0">
                                    <CalendarIcon size={16} />
                                </span>
                                <div className={raleway.className}>
                                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500">
                                        Stay Dates
                                    </p>
                                    <p className="text-sm sm:text-base font-semibold text-stone-900">
                                        {format(search.dateRange.from, 'MMM dd, yyyy')}
                                        <span className="mx-2 text-[#a8823c]">→</span>
                                        {format(search.dateRange.to, 'MMM dd, yyyy')}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-6 sm:gap-8">
                                <div className="flex items-center gap-2.5">
                                    <Moon size={16} className="text-[#a8823c]" />
                                    <span className={`${raleway.className} text-sm sm:text-base font-semibold text-stone-800`}>
                                        {nights} {nights === 1 ? 'Night' : 'Nights'}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <Users size={16} className="text-[#a8823c]" />
                                    <span className={`${raleway.className} text-sm sm:text-base font-semibold text-stone-800`}>
                                        {guestCount} {guestCount === 1 ? 'Guest' : 'Guests'}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2.5">
                                    <BedDouble size={16} className="text-[#a8823c]" />
                                    <span className={`${raleway.className} text-sm sm:text-base font-semibold text-stone-800`}>
                                        {roomCount} {roomCount === 1 ? 'Room' : 'Rooms'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Guest Rooms */}
                    <div className="mb-16">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="h-px w-8 bg-[#C9A96E]" />
                            <h2
                                className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-stone-900`}
                            >
                                Guest Rooms
                            </h2>
                            <span className="h-px flex-1 bg-stone-200" />
                        </div>

                        <div className="flex flex-col gap-6">
                            {rooms.map((room) => (
                                <div key={room.name} className="booking-card" style={{ opacity: 0 }}>
                                    <RoomCard
                                        room={room}
                                        nights={nights}
                                        rooms={roomCount}
                                        data={search}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Signature Suites */}
                    <div>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="h-px w-8 bg-[#C9A96E]" />
                            <h2
                                className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-stone-900`}
                            >
                                Signature Suites
                            </h2>
                            <span className="h-px flex-1 bg-stone-200" />
                        </div>

                        <div className="flex flex-col gap-6">
                            {suites.map((room) => (
                                <div key={room.name} className="booking-card" style={{ opacity: 0 }}>
                                    <SuiteCard
                                        room={room}
                                        nights={nights}
                                        rooms={roomCount}
                                        data={search}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <FooterPages
                subtitle="Need Assistance?"
                title="Our reception is here 24/7"
                imageSrc="/assets/HotelReception2.jpg"
                buttonContent="Contact Us"
                ButtonDestination="/contact"
            />
        </div>
    )
}

export default BookingPageContent
