'use client'

import { raleway } from '@/app/font'
import { Phone } from 'lucide-react'

const ContactBtn = () => {
    const scrollToContact = () => {
        const el = document.getElementById('contactInformation')
        if (el) {
            const y = el.getBoundingClientRect().top + window.scrollY
            window.scrollTo({
                top: y - 80,
                behavior: 'smooth',
            })
        }
    }

    return (
        <button
            type="button"
            onClick={scrollToContact}
            className={`${raleway.className} group inline-flex items-center gap-2.5 rounded-full border border-stone-300 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-stone-700 hover:border-[#C9A96E] hover:text-[#a8823c] transition-colors cursor-pointer`}
        >
            <Phone size={14} className="text-[#a8823c]" />
            <span>Contact</span>
        </button>
    )
}

export default ContactBtn
