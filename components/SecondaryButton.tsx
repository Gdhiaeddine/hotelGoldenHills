import { raleway } from '@/app/font'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Link from 'next/link'

const SecondaryButton = ({ content, destination }: { content?: string; destination: string }) => {
    return (
        <Link
            href={destination}
            className={`${raleway.className} group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-white/75 bg-black/25 backdrop-blur-sm px-9 py-3.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-white transition-all duration-400 hover:border-[#C9A96E] hover:text-[#0d0b08] hover:shadow-[0_12px_30px_rgba(0,0,0,0.35)] cursor-pointer whitespace-nowrap`}
        >
            {/* Sliding gold fill */}
            <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-[#C9A96E] transition-transform duration-400 ease-out group-hover:scale-x-100"
            />
            {content ? (
                <>
                    <span className="relative z-10">{content}</span>
                    <ArrowRight
                        size={15}
                        className="relative z-10 text-[#e6c77c] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0d0b08]"
                    />
                </>
            ) : (
                <ChevronDown
                    size={16}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-y-0.5"
                />
            )}
        </Link>
    )
}

export default SecondaryButton
