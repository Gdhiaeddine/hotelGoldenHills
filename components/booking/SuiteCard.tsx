'use client'

import { cormorant, raleway } from '@/app/font'
import { Suite } from '@/data/rooms'
import { ArrowRight, ArrowUpRight, Star, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import HotelBooking from '../Reservation'
import { Step1Data } from '../HeroSection'

type SuiteCardProps = {
    room: Suite
    nights: number
    rooms: number
    data: Step1Data
}

const SuiteCard = ({ room, nights, rooms, data }: SuiteCardProps) => {
    const totalPrice = room.price * nights * rooms
    const avgPerNight = room.price * rooms
    const [openForm, setOpenForm] = useState(false)

    const step1Data: Step1Data = {
        ...data,
        roomType: room.name,
        totalPrice,
    }

    return (
        <article className="group bg-[#0d0b08] border border-[#C9A96E]/40 hover:border-[#C9A96E] shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden text-white">
            <div className="flex flex-col lg:flex-row">
                {/* Image */}
                <div className="relative h-64 sm:h-72 lg:h-auto w-full lg:w-[340px] shrink-0 overflow-hidden">
                    <Image
                        src={room.images[0].path}
                        alt={room.images[0].alt}
                        fill
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Details */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                                className={`${raleway.className} inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#e6c77c]`}
                            >
                                <Star size={12} fill="currentColor" />
                                Signature Suite
                            </span>
                            <Link
                                href={`/accommodation/suites/${room.slug}`}
                                className={`${raleway.className} inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#e6c77c]/85 hover:text-[#f2d68a] transition-colors`}
                            >
                                <span>Suite Details</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>

                        <h3 className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-[#f5edd6] leading-tight`}>
                            {room.name}
                        </h3>

                        <p className={`${raleway.className} text-sm sm:text-base text-stone-300 leading-relaxed line-clamp-2`}>
                            {room.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <span
                                className={`${raleway.className} inline-flex items-center gap-1.5 text-xs font-medium text-stone-200 bg-white/10 px-3 py-1 rounded-full`}
                            >
                                <Users size={13} className="text-[#e6c77c]" />
                                {room.guests}
                            </span>
                            <span
                                className={`${raleway.className} text-xs font-medium text-[#e6c77c] bg-[#C9A96E]/15 border border-[#C9A96E]/30 px-3 py-1 rounded-full`}
                            >
                                Flexible Rate · Full Spa Access
                            </span>
                        </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10 pt-5">
                        <div className={raleway.className}>
                            <div className="flex items-baseline gap-2">
                                <span className={`${cormorant.className} text-3xl sm:text-4xl font-bold text-[#e6c77c]`}>
                                    {avgPerNight.toLocaleString('fr-DZ')}
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                                    DZD / night
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-stone-400 mt-0.5">
                                {totalPrice.toLocaleString('fr-DZ')} DZD total for {nights}{' '}
                                {nights === 1 ? 'night' : 'nights'} · {rooms}{' '}
                                {rooms === 1 ? 'room' : 'rooms'}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setOpenForm(true)}
                            className={`${raleway.className} group/btn inline-flex items-center justify-center gap-2.5 rounded-full bg-[#C9A96E] hover:bg-[#b8924a] px-8 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#0d0b08] transition-all duration-300 cursor-pointer shrink-0 shadow-md`}
                        >
                            <span>Book Suite</span>
                            <ArrowRight
                                size={14}
                                className="transition-transform duration-300 group-hover/btn:translate-x-1"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {openForm && <HotelBooking data={step1Data} onClose={() => setOpenForm(false)} />}
        </article>
    )
}

export default SuiteCard
