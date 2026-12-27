'use client'
import { raleway } from '@/app/font'
import { Handbag } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'

const BookingAction = () => {
    const [visible, setVisible] = useState(true)
    const [scrolled, setScrolled] = useState(false)
    const lastScrollY = useRef(0)

    useEffect(() => {
        const onScroll = () => {
            const current = window.scrollY
            setVisible(current < lastScrollY.current || current < 20)
            setScrolled(current > 20)
            lastScrollY.current = current
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <nav
            className={`headerNav fixed top-4 right-4 sm:right-8 z-20 transition-all duration-500 ${
                visible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'
            }`}
        >
            <Link
                href="/booking"
                className={`${raleway.className} group flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] border transition-all duration-300 cursor-pointer ${
                    scrolled
                        ? 'bg-[#0d0b08]/90 backdrop-blur-md border-[#C9A96E]/60 text-white shadow-lg hover:bg-[#C9A96E] hover:text-[#0d0b08]'
                        : 'bg-black/25 backdrop-blur-sm border-white/30 text-white hover:border-[#C9A96E] hover:bg-[#C9A96E] hover:text-[#0d0b08]'
                }`}
            >
                <span>Booking</span>
                <Handbag
                    size={14}
                    className="text-[#e6c77c] transition-colors duration-300 group-hover:text-[#0d0b08]"
                />
            </Link>
        </nav>
    )
}

export default BookingAction
