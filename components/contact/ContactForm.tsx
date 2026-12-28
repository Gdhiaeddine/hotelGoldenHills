'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { cormorant, raleway } from '@/app/font'
import { Field, FieldError, FieldGroup, FieldLabel } from '../ui/field'
import { useForm } from 'react-hook-form'
import { Input } from '../ui/input'
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'
import { ArrowRight, CheckCircle2 } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const formSchema = z.object({
    fullName: z
        .string()
        .min(4, 'Full name must be at least 4 characters.')
        .max(32, 'Full name must be at most 32 characters.'),
    contact: z
        .string()
        .min(9, 'Contact must be at least 9 characters.')
        .max(50, 'Contact must be at most 50 characters.'),
    message: z
        .string()
        .min(10, 'Message must be at least 10 characters.')
        .max(500, 'Message must be at most 500 characters.'),
})

type FormValues = z.infer<typeof formSchema>

const ContactForm = () => {
    const [submitted, setSubmitted] = useState(false)
    const sectionRef = useRef<HTMLDivElement>(null)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            fullName: '',
            contact: '',
            message: '',
        },
    })

    useEffect(() => {
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

        const ctx = gsap.context(() => {
            const card = sectionRef.current?.querySelector('.cf-card')
            if (!card) return
            if (prefersReduced) {
                gsap.set(card, { opacity: 1, clearProps: 'transform' })
                return
            }
            gsap.fromTo(
                card,
                { y: 36, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.85,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 78%',
                        toggleActions: 'play none none none',
                    },
                }
            )
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const onSubmit = (data: FormValues) => {
        console.log(data)
        setSubmitted(true)
        reset()
    }

    return (
        <section
            ref={sectionRef}
            className="w-full py-16 sm:py-24 px-4 sm:px-6 flex justify-center items-center"
        >
            <div
                className="cf-card w-full max-w-4xl bg-white border border-[#C9A96E]/50 shadow-xl p-6 sm:p-12"
                style={{ opacity: 0 }}
            >
                <div className="mb-8 flex flex-col gap-3 justify-center items-center text-center">
                    <span
                        className={`${raleway.className} text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-[#a8823c]`}
                    >
                        Write to Us
                    </span>
                    <h2 className={`${cormorant.className} font-semibold text-4xl sm:text-5xl text-stone-900`}>
                        Contact Form
                    </h2>
                    <div className="w-16 h-px bg-[#C9A96E] my-1" />
                    <p
                        className={`${raleway.className} text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed`}
                    >
                        Can&apos;t find the contact and information you&apos;re looking for? Write to us via this quick form.
                    </p>
                </div>

                {submitted && (
                    <div
                        role="status"
                        className={`${raleway.className} mb-6 flex items-center gap-3 rounded-sm border border-[#C9A96E]/60 bg-[#faf8f4] px-5 py-4 text-sm sm:text-base text-stone-800`}
                    >
                        <CheckCircle2 size={20} className="text-[#a8823c] shrink-0" />
                        <span>Thank you for your message. Our team will get back to you shortly.</span>
                    </div>
                )}

                <form id="form-rhf-contact" onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
                    <FieldGroup>
                        <Field data-invalid={!!errors.fullName}>
                            <FieldLabel
                                htmlFor="form-rhf-fullname"
                                className={`${raleway.className} text-xs font-semibold uppercase tracking-[0.18em] text-stone-600`}
                            >
                                Full Name
                            </FieldLabel>
                            <Input
                                {...register('fullName')}
                                id="form-rhf-fullname"
                                aria-invalid={!!errors.fullName}
                                placeholder="John Doe"
                                autoComplete="off"
                                className={`${raleway.className} w-full h-12 bg-white border border-stone-300 focus-visible:border-[#C9A96E] focus-visible:ring-[#C9A96E]/25 rounded-sm px-4 text-stone-900 placeholder:text-stone-400 text-base outline-none`}
                            />
                            {errors.fullName && <FieldError errors={[errors.fullName]} />}
                        </Field>

                        <Field data-invalid={!!errors.contact}>
                            <FieldLabel
                                htmlFor="form-rhf-contact"
                                className={`${raleway.className} text-xs font-semibold uppercase tracking-[0.18em] text-stone-600`}
                            >
                                Contact
                            </FieldLabel>
                            <Input
                                {...register('contact')}
                                id="form-rhf-contact"
                                aria-invalid={!!errors.contact}
                                placeholder="Email or phone number"
                                autoComplete="off"
                                className={`${raleway.className} w-full h-12 bg-white border border-stone-300 focus-visible:border-[#C9A96E] focus-visible:ring-[#C9A96E]/25 rounded-sm px-4 text-stone-900 placeholder:text-stone-400 text-base outline-none`}
                            />
                            {errors.contact && <FieldError errors={[errors.contact]} />}
                        </Field>

                        <Field data-invalid={!!errors.message}>
                            <FieldLabel
                                htmlFor="form-rhf-message"
                                className={`${raleway.className} text-xs font-semibold uppercase tracking-[0.18em] text-stone-600`}
                            >
                                Message
                            </FieldLabel>
                            <textarea
                                {...register('message')}
                                id="form-rhf-message"
                                aria-invalid={!!errors.message}
                                placeholder="Write your message here..."
                                autoComplete="off"
                                rows={5}
                                className={`${raleway.className} w-full bg-white border border-stone-300 focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/25 rounded-sm py-3 px-4 text-stone-900 placeholder:text-stone-400 text-base outline-none resize-none transition-colors`}
                            />
                            {errors.message && <FieldError errors={[errors.message]} />}
                        </Field>
                    </FieldGroup>

                    <div className="pt-2 flex justify-center">
                        <button
                            type="submit"
                            className={`${raleway.className} group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full border border-[#1a1612] bg-transparent px-10 py-3.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.22em] text-[#1a1612] transition-all duration-400 hover:border-[#C9A96E] hover:text-[#0d0b08] hover:shadow-[0_12px_30px_rgba(201,169,110,0.28)] cursor-pointer`}
                        >
                            <span
                                aria-hidden="true"
                                className="absolute inset-0 origin-left scale-x-0 bg-[#C9A96E] transition-transform duration-400 ease-out group-hover:scale-x-100"
                            />
                            <span className="relative z-10">Send Message</span>
                            <ArrowRight
                                size={15}
                                className="relative z-10 text-[#a8823c] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#0d0b08]"
                            />
                        </button>
                    </div>
                </form>
            </div>
        </section>
    )
}

export default ContactForm
