import { raleway } from '@/app/font'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const BookingBtn = () => {
    return (
        <Link
            href="/booking"
            className={`${raleway.className} group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#1a1612] bg-[#0d0b08] px-8 py-3 text-xs font-bold uppercase tracking-[0.22em] text-white transition-all duration-400 hover:border-[#C9A96E] hover:text-[#0d0b08] hover:shadow-[0_10px_24px_rgba(201,169,110,0.28)] cursor-pointer`}
        >
            <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-[#C9A96E] transition-transform duration-400 ease-out group-hover:scale-x-100"
            />
            <span className="relative z-10">Book Now</span>
            <ArrowRight
                size={15}
                className="relative z-10 text-[#e6c77c] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0d0b08]"
            />
        </Link>
    )
}

export default BookingBtn
