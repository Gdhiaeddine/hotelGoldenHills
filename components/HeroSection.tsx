'use client'
import Image from "next/image";
import { ArrowRight, BedDouble, CalendarIcon, Minus, Plus, Star, Users } from "lucide-react";
import { differenceInCalendarDays, format } from "date-fns";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useEffect, useRef, useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import { cormorant, ebGaramond, raleway } from "../app/font";
import Link from "next/link";
import * as z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { animate, splitText, stagger } from "animejs";
import { gsap } from "gsap";
import { useRouter } from "next/navigation";
import SecondaryButton from "./SecondaryButton";

const formSchema = z.object({
    totalPrice: z.number().optional(),
    roomType: z.string().optional(),
    nbPrsn: z
        .string()
        .min(1, "Please enter number of guests")
        .regex(/^[1-9][0-9]*$/, "Invalid number of guests"),
    nbRooms: z
        .string()
        .min(1, "Please enter number of rooms")
        .regex(/^[1-9][0-9]*$/, "Invalid number of rooms"),
    dateRange: z.object({
        from: z.date(),
        to: z.date(),
    }).refine(data => data.from && data.to, {
        message: "Please select check-in and check-out dates",
        path: ["from"],
    }),
});

export type Step1Data = z.infer<typeof formSchema>;

export default function HeroSection({
    title,
    subTitle,
    description,
    isForm,
    type,
    HeroSectionImage,
    isButton,
    buttonContent,
    buttonDestination,
    onSearch,
}: {
    title?: string;
    subTitle?: string;
    description?: string;
    isForm?: boolean;
    type?: string;
    HeroSectionImage?: string;
    isButton?: boolean;
    buttonContent?: string;
    buttonDestination?: string;
    onSearch?: (data: Step1Data) => void;
}) {
    const heroRef = useRef<HTMLDivElement>(null);
    const bgRef = useRef<HTMLDivElement>(null);
    const headerRef = useRef<HTMLDivElement>(null);
    const subTitleRef = useRef<HTMLDivElement>(null);
    const h1Ref = useRef<HTMLHeadingElement>(null);
    const descRef = useRef<HTMLParagraphElement>(null);
    const formCardRef = useRef<HTMLDivElement>(null);
    const btnRef = useRef<HTMLDivElement>(null);
    const scrollCueRef = useRef<HTMLDivElement>(null);

    const [isDesktop, setIsDesktop] = useState(true);
    const [datePopoverOpen, setDatePopoverOpen] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 768px)");
        const update = () => setIsDesktop(mq.matches);
        update();
        mq.addEventListener("change", update);
        return () => mq.removeEventListener("change", update);
    }, []);

    useEffect(() => {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let splitInstance: ReturnType<typeof splitText> | null = null;

        const ctx = gsap.context(() => {
            if (prefersReduced) {
                gsap.set(
                    [
                        bgRef.current,
                        headerRef.current,
                        subTitleRef.current,
                        h1Ref.current,
                        descRef.current,
                        formCardRef.current,
                        btnRef.current,
                        scrollCueRef.current,
                    ].filter(Boolean),
                    { clearProps: "all", opacity: 1 }
                );
                return;
            }

            if (bgRef.current) {
                gsap.fromTo(
                    bgRef.current,
                    { scale: 1.09 },
                    { scale: 1, duration: 2.4, ease: "power2.out" }
                );
            }

            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

            if (headerRef.current) {
                tl.fromTo(
                    headerRef.current,
                    { y: -16, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8 },
                    0.05
                );
            }

            if (subTitleRef.current) {
                const lines = subTitleRef.current.querySelectorAll(".hero-hairline");
                const label = subTitleRef.current.querySelector("h2");
                if (lines.length) {
                    tl.fromTo(
                        lines,
                        { scaleX: 0, opacity: 0 },
                        { scaleX: 1, opacity: 1, duration: 0.75, ease: "power2.inOut" },
                        0.25
                    );
                }
                if (label) {
                    tl.fromTo(
                        label,
                        { y: 12, opacity: 0 },
                        { y: 0, opacity: 1, duration: 0.7 },
                        0.2
                    );
                }
            }

            if (h1Ref.current) {
                gsap.set(h1Ref.current, { opacity: 1 });
                splitInstance = splitText(h1Ref.current, {
                    chars: { wrap: "clip" },
                });

                animate(splitInstance.chars, {
                    translateY: ["105%", "0%"],
                    opacity: [0, 1],
                    duration: 700,
                    ease: "out(4)",
                    delay: stagger(38, { start: 260 }),
                });
            }

            if (descRef.current) {
                tl.fromTo(
                    descRef.current,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.85 },
                    0.55
                );
            }

            if (formCardRef.current) {
                tl.fromTo(
                    formCardRef.current,
                    { y: 30, opacity: 0, scale: 0.98 },
                    { y: 0, opacity: 1, scale: 1, duration: 0.9 },
                    0.75
                );
            }

            if (btnRef.current) {
                tl.fromTo(
                    btnRef.current,
                    { y: 18, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.75 },
                    0.8
                );
            }

            if (scrollCueRef.current) {
                tl.fromTo(
                    scrollCueRef.current,
                    { opacity: 0, y: 10 },
                    { opacity: 1, y: 0, duration: 0.8 },
                    1.15
                );
            }
        }, heroRef);

        return () => {
            ctx.revert();
            splitInstance?.revert();
        };
    }, [title]);

    const router = useRouter();

    const onStep1Submit = (data: Step1Data) => {
        if (onSearch) {
            onSearch(data);
        } else {
            const params = new URLSearchParams({
                nbPrsn: data.nbPrsn,
                nbRooms: data.nbRooms,
                from: data.dateRange.from ? data.dateRange.from.toISOString() : "",
                to: data.dateRange.to ? data.dateRange.to.toISOString() : "",
            });
            router.push(`/booking?${params.toString()}`);
        }
    };

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            nbPrsn: "2",
            nbRooms: "1",
            dateRange: {
                from: undefined,
                to: undefined,
            },
        },
    });

    const firstError =
        form.formState.errors.dateRange?.from?.message ||
        form.formState.errors.dateRange?.message ||
        form.formState.errors.nbPrsn?.message ||
        form.formState.errors.nbRooms?.message;

    const adjustCount = (fieldName: "nbPrsn" | "nbRooms", currentVal: string, delta: number, max: number) => {
        const parsed = parseInt(currentVal || "1", 10);
        const safeCurrent = Number.isNaN(parsed) ? 1 : parsed;
        const next = Math.min(max, Math.max(1, safeCurrent + delta));
        form.setValue(fieldName, String(next), { shouldValidate: true, shouldDirty: true });
    };

    const navPages = [
        { name: "Home", url: "/" },
        { name: "About us", url: "/hotel" },
        { name: "Rooms", url: "/accommodation" },
        { name: "Wellness", url: "/wellness-spa" },
        { name: "Gastronomy", url: "/gastro" },
        { name: "Events", url: "/events" },
        { name: "Contact", url: "/contact" },
    ];

    return (
        <div
            ref={heroRef}
            className="min-h-screen relative flex flex-col overflow-hidden bg-[#0c0a06]"
        >
            {/* Background with subtle Ken Burns settle */}
            <div ref={bgRef} className="absolute inset-0 will-change-transform">
                <Image
                    src={HeroSectionImage ?? "/RoomPresentation.png"}
                    alt="Hero background"
                    fill
                    priority
                    className="object-cover object-center"
                />
            </div>

            {/* Layered vignette gradient for contrast and luxury depth */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70 pointer-events-none" />

            {/* Top Banner */}
            <div
                ref={headerRef}
                className="backdrop-blur-md bg-black/20 border-b border-white/20 relative z-10 text-white"
            >
                <div className="Header flex justify-center w-full gap-4 border-b border-white/20 text-3xl items-center py-4">
                    <div
                        className={`${cormorant.className} text-xl font-semibold tracking-widest text-white/75 hidden md:block cursor-default hover:text-[#d4af37] transition-colors`}
                    >
                        2025
                    </div>
                    <div>
                        <Link href="/">
                            <Image
                                src="/assets/logo.png"
                                height={120}
                                width={120}
                                alt="Golden Hills"
                                className="brightness-0 invert transition-all duration-300 hover:brightness-100 hover:invert-0"
                            />
                        </Link>
                    </div>
                    <div className="hidden md:flex gap-1 text-[#d4af37]">
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                        <Star size={14} fill="currentColor" />
                    </div>
                </div>

                <nav
                    className={`${raleway.className} uppercase NavBar md:flex justify-center items-center gap-10 w-full py-4 text-xs tracking-[0.2em] font-medium hidden`}
                >
                    {navPages.map((page, index) => (
                        <Link
                            key={index}
                            href={page.url}
                            className="group relative py-1 cursor-pointer text-white/90 hover:text-[#d4af37] transition-colors"
                        >
                            {page.name}
                            <span className="absolute left-0 bottom-0 h-px w-full origin-left scale-x-0 bg-[#d4af37] transition-transform duration-300 group-hover:scale-x-100" />
                        </Link>
                    ))}
                </nav>
            </div>

            {/* Center Hero Content */}
            <div className="flex-1 flex flex-col text-white items-center justify-center relative z-10 text-center gap-3 px-4 sm:px-6 pt-8 pb-16">
                {subTitle && (
                    <div ref={subTitleRef} className="flex items-center justify-center gap-4">
                        <span className="hero-hairline h-px w-8 sm:w-14 bg-[#d4af37]/80 origin-right" />
                        <h2
                            className={`${ebGaramond.className} text-[#e6c77c] tracking-[0.32em] uppercase text-base sm:text-xl lg:text-2xl font-medium`}
                        >
                            {subTitle}
                        </h2>
                        <span className="hero-hairline h-px w-8 sm:w-14 bg-[#d4af37]/80 origin-left" />
                    </div>
                )}

                {title && (
                    <h1
                        className={`${cormorant.className} ${
                            type === "aboutUs" ? "text-4xl" : "text-5xl sm:text-7xl md:text-8xl"
                        } lg:max-w-4xl tracking-wide font-semibold capitalize leading-[1.05] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] ${
                            type === "home" ? "text-[#f2d68a]" : "text-white"
                        }`}
                        ref={h1Ref}
                        style={{ opacity: 0 }}
                    >
                        {title}
                    </h1>
                )}

                {description && (
                    <p
                        ref={descRef}
                        className={`${raleway.className} text-white/90 tracking-wide font-light ${
                            type === "aboutUs" ? "text-sm" : "text-base sm:text-lg"
                        } mt-2 mb-6 sm:mb-8 max-w-xl leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]`}
                    >
                        {description}
                    </p>
                )}

                {isForm && (
                    <div ref={formCardRef} className="w-full max-w-5xl">
                        <form
                            onSubmit={form.handleSubmit(onStep1Submit)}
                            className="w-full"
                            noValidate
                        >
                            <div className="bg-white/95 backdrop-blur-md border border-[#C9A96E]/45 rounded-md shadow-[0_24px_60px_rgba(0,0,0,0.38)] overflow-hidden text-left">
                                <div className="flex flex-col lg:flex-row lg:items-stretch divide-y lg:divide-y-0 lg:divide-x divide-stone-200">
                                    {/* Date Range Picker */}
                                    <Controller
                                        name="dateRange"
                                        control={form.control}
                                        render={({ field, fieldState }) => {
                                            const nightCount =
                                                field.value?.from && field.value?.to
                                                    ? Math.max(0, differenceInCalendarDays(field.value.to, field.value.from))
                                                    : 0;
                                            return (
                                            <div className="flex-1 min-w-0 lg:min-w-[300px]">
                                                <Popover open={datePopoverOpen} onOpenChange={setDatePopoverOpen}>
                                                    <PopoverTrigger asChild>
                                                        <button
                                                            id="date-picker-range"
                                                            type="button"
                                                            className={`w-full h-full px-5 py-4 text-left flex items-center gap-3.5 transition-colors hover:bg-stone-50/90 focus:outline-none focus-visible:bg-stone-50 cursor-pointer ${
                                                                fieldState.invalid ? "bg-red-50/50" : ""
                                                            }`}
                                                        >
                                                            <div className="w-10 h-10 rounded-full bg-[#C9A96E]/12 flex items-center justify-center shrink-0">
                                                                <CalendarIcon size={18} className="text-[#a8823c]" />
                                                            </div>
                                                            <div className="min-w-0 flex-1">
                                                                <div className="flex items-center justify-between gap-2 mb-1">
                                                                    <span
                                                                        className={`${raleway.className} text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500`}
                                                                    >
                                                                        Check-in — Check-out
                                                                    </span>
                                                                    {nightCount > 0 && (
                                                                        <span
                                                                            className={`${raleway.className} text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C9A96E]/20 text-[#8a6a2e] whitespace-nowrap`}
                                                                        >
                                                                            {nightCount} {nightCount === 1 ? "night" : "nights"}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <div
                                                                    className={`${raleway.className} text-[15px] font-medium truncate ${
                                                                        field.value?.from ? "text-stone-900" : "text-stone-400"
                                                                    }`}
                                                                >
                                                                    {field.value?.from ? (
                                                                        field.value.to ? (
                                                                            <span>
                                                                                {format(field.value.from, "MMM dd, yyyy")}
                                                                                <span className="mx-2 text-[#b8924a]">→</span>
                                                                                {format(field.value.to, "MMM dd, yyyy")}
                                                                            </span>
                                                                        ) : (
                                                                            <span>
                                                                                {format(field.value.from, "MMM dd, yyyy")}
                                                                                <span className="ml-2 text-stone-400 text-xs">
                                                                                    (Select check-out)
                                                                                </span>
                                                                            </span>
                                                                        )
                                                                    ) : (
                                                                        <span>Select your stay dates</span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </button>
                                                    </PopoverTrigger>

                                                    <PopoverContent
                                                        className={`w-auto p-2 bg-white border border-[#C9A96E]/35 shadow-2xl rounded-md ${raleway.className}`}
                                                        align="start"
                                                        sideOffset={10}
                                                    >
                                                        <Calendar
                                                            className="text-stone-900 bg-white"
                                                            mode="range"
                                                            defaultMonth={field.value?.from ?? new Date()}
                                                            selected={field.value}
                                                            onSelect={(range) => {
                                                                field.onChange(range);
                                                                if (range?.from && range?.to && range.from.getTime() !== range.to.getTime()) {
                                                                    setDatePopoverOpen(false);
                                                                }
                                                            }}
                                                            numberOfMonths={isDesktop ? 2 : 1}
                                                            disabled={{ before: new Date(new Date().setHours(0, 0, 0, 0)) }}
                                                        />
                                                    </PopoverContent>
                                                </Popover>
                                            </div>
                                            );
                                        }}
                                    />

                                    {/* Guests Stepper */}
                                    <Controller
                                        name="nbPrsn"
                                        control={form.control}
                                        render={({ field }) => {
                                            const count = parseInt(field.value || "1", 10) || 1;
                                            return (
                                                <div className="px-5 py-4 flex items-center gap-3.5 lg:w-52 shrink-0">
                                                    <div className="w-10 h-10 rounded-full bg-[#C9A96E]/12 flex items-center justify-center shrink-0">
                                                        <Users size={18} className="text-[#a8823c]" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <label
                                                            htmlFor="form-rhf-nbPrsn"
                                                            className={`${raleway.className} block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 mb-1`}
                                                        >
                                                            Guests
                                                        </label>
                                                        <div className="flex items-center justify-between gap-2">
                                                            <button
                                                                type="button"
                                                                aria-label="Decrease guests"
                                                                onClick={() => adjustCount("nbPrsn", field.value, -1, 20)}
                                                                disabled={count <= 1}
                                                                className="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 hover:border-[#C9A96E] hover:text-[#8a6a2e] hover:bg-[#C9A96E]/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                                            >
                                                                <Minus size={13} />
                                                            </button>
                                                            <input
                                                                {...field}
                                                                id="form-rhf-nbPrsn"
                                                                readOnly
                                                                className={`${raleway.className} w-8 text-center text-[15px] font-semibold text-stone-900 bg-transparent outline-none`}
                                                            />
                                                            <button
                                                                type="button"
                                                                aria-label="Increase guests"
                                                                onClick={() => adjustCount("nbPrsn", field.value, 1, 20)}
                                                                disabled={count >= 20}
                                                                className="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 hover:border-[#C9A96E] hover:text-[#8a6a2e] hover:bg-[#C9A96E]/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                                            >
                                                                <Plus size={13} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        }}
                                    />

                                    {/* Rooms Stepper */}
                                    <Controller
                                        name="nbRooms"
                                        control={form.control}
                                        render={({ field }) => {
                                            const count = parseInt(field.value || "1", 10) || 1;
                                            return (
                                                <div className="px-5 py-4 flex items-center gap-3.5 lg:w-52 shrink-0">
                                                    <div className="w-10 h-10 rounded-full bg-[#C9A96E]/12 flex items-center justify-center shrink-0">
                                                        <BedDouble size={18} className="text-[#a8823c]" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <label
                                                            htmlFor="form-rhf-nbRooms"
                                                            className={`${raleway.className} block text-[11px] font-semibold uppercase tracking-[0.16em] text-stone-500 mb-1`}
                                                        >
                                                            Rooms
                                                        </label>
                                                        <div className="flex items-center justify-between gap-2">
                                                            <button
                                                                type="button"
                                                                aria-label="Decrease rooms"
                                                                onClick={() => adjustCount("nbRooms", field.value, -1, 10)}
                                                                disabled={count <= 1}
                                                                className="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 hover:border-[#C9A96E] hover:text-[#8a6a2e] hover:bg-[#C9A96E]/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                                            >
                                                                <Minus size={13} />
                                                            </button>
                                                            <input
                                                                {...field}
                                                                id="form-rhf-nbRooms"
                                                                readOnly
                                                                className={`${raleway.className} w-8 text-center text-[15px] font-semibold text-stone-900 bg-transparent outline-none`}
                                                            />
                                                            <button
                                                                type="button"
                                                                aria-label="Increase rooms"
                                                                onClick={() => adjustCount("nbRooms", field.value, 1, 10)}
                                                                disabled={count >= 10}
                                                                className="w-7 h-7 rounded-full border border-stone-300 flex items-center justify-center text-stone-700 hover:border-[#C9A96E] hover:text-[#8a6a2e] hover:bg-[#C9A96E]/10 disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                                                            >
                                                                <Plus size={13} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        }}
                                    />

                                    {/* Submit CTA */}
                                    <div className="p-3 lg:p-2 flex items-stretch shrink-0">
                                        <button
                                            type="submit"
                                            className={`${raleway.className} group w-full lg:w-auto px-7 py-3.5 lg:py-0 rounded-sm bg-[#C9A96E] hover:bg-[#b8924a] active:bg-[#a6813e] text-[#0f1923] text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer whitespace-nowrap shadow-sm`}
                                        >
                                            <span>Reserve Now</span>
                                            <ArrowRight
                                                size={15}
                                                className="transition-transform duration-300 group-hover:translate-x-1"
                                            />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Clear validation feedback directly under the bar */}
                            {firstError && (
                                <p
                                    role="alert"
                                    className={`${raleway.className} mt-2.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-950/75 border border-red-400/40 text-red-100 text-xs font-medium backdrop-blur-sm`}
                                >
                                    {firstError}
                                </p>
                            )}
                        </form>
                    </div>
                )}

                {isButton && (
                    <div ref={btnRef}>
                        <SecondaryButton content={buttonContent ?? ""} destination={buttonDestination ?? "#"} />
                    </div>
                )}
            </div>

            {/* Subtle scroll cue on home hero */}
            {type === "home" && (
                <div
                    ref={scrollCueRef}
                    className="hidden sm:flex flex-col items-center pb-6 relative z-10 pointer-events-none"
                >
                    <div className="w-px h-10 bg-white/25 overflow-hidden relative">
                        <div className="w-full h-full bg-[#d4af37] animate-hero-scroll-line" />
                    </div>
                </div>
            )}
        </div>
    );
}
