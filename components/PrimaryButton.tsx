import { raleway } from '@/app/font'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

const PrimaryButton = ({ content, destination }: { content: string; destination: string }) => {
    return (
        <Link
            href={destination}
            className={`${raleway.className} group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#1a1612] bg-transparent px-9 py-3.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#1a1612] transition-all duration-400 hover:border-[#C9A96E] hover:text-[#0d0b08] hover:shadow-[0_12px_30px_rgba(201,169,110,0.28)] cursor-pointer`}
        >
            {/* Sliding gold fill */}
            <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-[#C9A96E] transition-transform duration-400 ease-out group-hover:scale-x-100"
            />
            <span className="relative z-10">{content}</span>
            <ArrowRight
                size={15}
                className="relative z-10 text-[#a8823c] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0d0b08]"
            />
        </Link>
    )
}

export default PrimaryButton
