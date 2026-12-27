import { cormorant, raleway } from '@/app/font'
import Gallery from '@/components/accommodation/Gallery'
import FooterPages from '@/components/FooterPages'
import HeaderContent from '@/components/HeaderContent'
import HeroSection from '@/components/HeroSection'
import PrimaryButton from '@/components/PrimaryButton'
import { suites } from '@/data/rooms'
import { Star, Users } from 'lucide-react'
import Image from 'next/image'

const SuitesPage = () => {
    const GalleryImages = [
        { name: 'Suite Senior', path: '/assets/suites/SuiteSenior1.jpg' },
        { name: 'Suite Senior', path: '/assets/suites/SuiteSenior2.jpg' },
        { name: 'Suite Senior', path: '/assets/suites/SuiteSenior3.jpg' },
        { name: 'Suite Senior', path: '/assets/suites/SuiteSenior.jpg' },
        { name: 'Suite Presentation', path: '/assets/suites/SuitePresentation.jpg' },
        { name: 'Suite Junior', path: '/assets/suites/SuiteJunior.jpg' },
        { name: 'Suite Junior', path: '/assets/suites/SuiteJunior1.jpg' },
        { name: 'Suite Junior', path: '/assets/suites/SuiteJunior2.jpg' },
    ]

    return (
        <div>
            <HeroSection
                subTitle="Signature Collection"
                title="18 spacious suites"
                description="Expansive living spaces crafted with timeless elegance, privacy, and full Wellness & Spa access."
                type="home"
                HeroSectionImage="/assets/suites/SuiteSenior3.jpg"
                isButton={true}
                buttonContent="Browse Suites"
                buttonDestination="#suites-list"
            />

            <HeaderContent
                subtitle="Choose"
                title="Spacious accommodation with stylish furnishings."
            />

            <div id="suites-list" className="flex flex-col gap-16 sm:gap-24 max-w-6xl mx-auto px-6 sm:px-10 py-8 sm:py-12 scroll-mt-24">
                {suites.map((room, index) => {
                    const isEven = index % 2 === 0

                    const imageBlock = (
                        <div className="w-full lg:flex-1 group relative aspect-4/5 overflow-hidden shadow-xl">
                            <Image
                                src={room.images[0].path}
                                fill
                                alt={room.images[0].alt}
                                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                            <div className="absolute bottom-6 left-6 border border-[#C9A96E]/70 bg-black/50 backdrop-blur-sm px-5 py-2.5 text-left">
                                <span
                                    className={`${raleway.className} block text-[10px] font-semibold tracking-[0.22em] uppercase text-[#f5edd6]/80`}
                                >
                                    Starting from
                                </span>
                                <p className={`${cormorant.className} text-[#e6c77c] font-bold text-2xl tracking-wide`}>
                                    {room.price.toLocaleString('fr-DZ')} DA
                                </p>
                            </div>
                        </div>
                    )

                    const textBlock = (
                        <div className="w-full lg:flex-1 flex flex-col gap-5 items-center lg:items-start text-center lg:text-left">
                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                                <span
                                    className={`${raleway.className} inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#a8823c] bg-[#C9A96E]/12 px-3.5 py-1.5 rounded-full`}
                                >
                                    <Star size={12} fill="currentColor" />
                                    Suite
                                </span>
                                <span
                                    className={`${raleway.className} inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600 bg-stone-100 px-3.5 py-1.5 rounded-full`}
                                >
                                    <Users size={13} className="text-[#a8823c]" />
                                    {room.guests}
                                </span>
                            </div>
                            <h2 className={`${cormorant.className} text-4xl sm:text-5xl font-semibold text-stone-900 leading-tight`}>
                                {room.name}
                            </h2>
                            <div className="w-14 h-px bg-[#C9A96E]" />
                            <p className={`${raleway.className} text-base sm:text-lg text-stone-600 leading-relaxed max-w-md`}>
                                {room.description}
                            </p>
                            <div className="pt-2">
                                <PrimaryButton
                                    content="View Suite"
                                    destination={`/accommodation/suites/${room.slug}`}
                                />
                            </div>
                        </div>
                    )

                    return (
                        <div
                            key={room.slug}
                            className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16"
                        >
                            {isEven ? (
                                <>
                                    {imageBlock}
                                    {textBlock}
                                </>
                            ) : (
                                <>
                                    <div className="w-full lg:flex-1 order-2 lg:order-1">{textBlock}</div>
                                    <div className="w-full lg:flex-1 order-1 lg:order-2">{imageBlock}</div>
                                </>
                            )}
                        </div>
                    )
                })}
            </div>

            <HeaderContent subtitle="Showcase" title="Suites Gallery" />
            <Gallery images={GalleryImages} />

            <FooterPages
                subtitle="Guest Rooms"
                title="Explore our comfortable rooms"
                buttonContent="View Rooms"
                ButtonDestination="/accommodation/rooms"
                imageSrc="/assets/rooms/DeluxeDoubleRoom1.JPG"
            />
        </div>
    )
}

export default SuitesPage
