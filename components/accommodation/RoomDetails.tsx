import { cormorant, raleway } from '@/app/font'
import { Room } from '@/data/rooms'
import BookingBtn from './BookingBtn'
import ContactBtn from './ContactBtn'

const RoomDetails = ({ room }: { room: Room }) => {
    return (
        <div className="w-full lg:w-[420px] xl:w-[460px] shrink-0 lg:sticky lg:top-24 bg-white border border-[#C9A96E]/55 shadow-xl p-3 sm:p-4">
            <div className="border border-stone-200 px-6 sm:px-8 py-8 flex flex-col gap-6">
                <div>
                    <span
                        className={`${raleway.className} text-xs font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}
                    >
                        Reservation Details
                    </span>
                    <h2 className={`${cormorant.className} text-3xl font-semibold text-stone-900 mt-1`}>
                        Stay Overview
                    </h2>
                    <div className="w-12 h-px bg-[#C9A96E] mt-3" />
                </div>

                <div className="flex flex-col divide-y divide-stone-200 border-y border-stone-200">
                    <div className="flex items-center justify-between gap-4 py-4">
                        <span
                            className={`${raleway.className} text-xs font-bold uppercase tracking-[0.18em] text-stone-500`}
                        >
                            Type
                        </span>
                        <span className={`${cormorant.className} text-2xl font-semibold text-stone-900 text-right`}>
                            {room.type}
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-4">
                        <span
                            className={`${raleway.className} text-xs font-bold uppercase tracking-[0.18em] text-stone-500`}
                        >
                            Guests
                        </span>
                        <span className={`${cormorant.className} text-2xl font-semibold text-stone-900 text-right`}>
                            {room.guests}
                        </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 py-4">
                        <span
                            className={`${raleway.className} text-xs font-bold uppercase tracking-[0.18em] text-stone-500`}
                        >
                            Rate
                        </span>
                        <div className="text-right">
                            <span className={`${cormorant.className} text-3xl font-bold text-[#a8823c]`}>
                                {room.price.toLocaleString('fr-DZ')}
                            </span>
                            <span className={`${raleway.className} ml-1.5 text-xs font-bold uppercase tracking-wider text-stone-500`}>
                                DZD / night
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <ContactBtn />
                    <BookingBtn />
                </div>
            </div>
        </div>
    )
}

export default RoomDetails
