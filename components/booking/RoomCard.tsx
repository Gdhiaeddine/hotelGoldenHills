'use client'

import { cormorant, raleway } from '@/app/font'
import { Room } from '@/data/rooms'
import { ArrowRight, ArrowUpRight, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import HotelBooking from '../Reservation'
import { Step1Data } from '../HeroSection'

type RoomCardProps = {
    room: Room
    nights: number
    rooms: number
    data: Step1Data
}

const RoomCard = ({ room, nights, rooms, data }: RoomCardProps) => {
    const totalPrice = room.price * nights * rooms
    const avgPerNight = room.price * rooms
    const [openForm, setOpenForm] = useState(false)

    const step1Data: Step1Data = {
        ...data,
        roomType: room.name,
        totalPrice,
    }

    return (
        <article className="group bg-white border border-stone-200 hover:border-[#C9A96E]/70 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="flex flex-col lg:flex-row">
                {/* Image */}
                <div className="relative h-64 sm:h-72 lg:h-auto w-full lg:w-[340px] shrink-0 overflow-hidden">
                    <Image
                        src={room.images[0].path}
                        alt={room.images[0].alt}
                        fill
                        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                </div>

                {/* Details */}
                <div className="flex-1 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                                className={`${raleway.className} text-[11px] font-bold uppercase tracking-[0.22em] text-[#a8823c]`}
                            >
                                {room.type || 'Guest Room'}
                            </span>
                            <Link
                                href={`/accommodation/rooms/${room.slug}`}
                                className={`${raleway.className} inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-stone-600 hover:text-[#a8823c] transition-colors`}
                            >
                                <span>Room Details</span>
                                <ArrowUpRight size={14} />
                            </Link>
                        </div>

                        <h3 className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-stone-900 leading-tight`}>
                            {room.name}
                        </h3>

                        <p className={`${raleway.className} text-sm sm:text-base text-stone-600 leading-relaxed line-clamp-2`}>
                            {room.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                            <span
                                className={`${raleway.className} inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 bg-stone-100 px-3 py-1 rounded-full`}
                            >
                                <Users size={13} className="text-[#a8823c]" />
                                {room.guests}
                            </span>
                            <span
                                className={`${raleway.className} text-xs font-medium text-stone-600 bg-[#C9A96E]/12 px-3 py-1 rounded-full`}
                            >
                                Flexible Rate · Spa Included
                            </span>
                        </div>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-stone-200 pt-5">
                        <div className={raleway.className}>
                            <div className="flex items-baseline gap-2">
                                <span className={`${cormorant.className} text-3xl sm:text-4xl font-bold text-stone-900`}>
                                    {avgPerNight.toLocaleString('fr-DZ')}
                                </span>
                                <span className="text-xs font-bold uppercase tracking-wider text-[#a8823c]">
                                    DZD / night
                                </span>
                            </div>
                            <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                                {totalPrice.toLocaleString('fr-DZ')} DZD total for {nights}{' '}
                                {nights === 1 ? 'night' : 'nights'} · {rooms}{' '}
                                {rooms === 1 ? 'room' : 'rooms'}
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setOpenForm(true)}
                            className={`${raleway.className} group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#1a1612] bg-transparent px-8 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#1a1612] transition-all duration-400 hover:border-[#C9A96E] hover:text-[#0d0b08] hover:shadow-[0_10px_24px_rgba(201,169,110,0.28)] cursor-pointer shrink-0`}
                        >
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 origin-left scale-x-0 bg-[#C9A96E] transition-transform duration-400 ease-out group-hover/btn:scale-x-100"
                            />
                            <span className="relative z-10">Book Now</span>
                            <ArrowRight
                                size={14}
                                className="relative z-10 text-[#a8823c] transition-all duration-300 group-hover/btn:translate-x-1 group-hover/btn:text-[#0d0b08]"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {openForm && <HotelBooking data={step1Data} onClose={() => setOpenForm(false)} />}
        </article>
    )
}

export default RoomCard
