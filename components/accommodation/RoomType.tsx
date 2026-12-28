import RoomTypeCard from './RoomTypeCard'
import HeaderContent from '../HeaderContent'

const RoomType = () => {
    return (
        <section
            id="rooms"
            className="flex flex-col items-center justify-center gap-10 sm:gap-14 max-w-11/12 xl:max-w-6xl mx-auto py-16 sm:py-24 relative"
        >
            <HeaderContent
                subtitle="Choose Your Stay"
                title="Do you prefer accommodation directly in the hotel, with all the services and comforts that belong to it? We offer comfortably furnished rooms and modern suites."
                isLong={true}
            />

            <RoomTypeCard
                imagePath="/assets/rooms/RoomPresentation.jpg"
                imageAlt="Golden Hills Rooms"
                AccommodationType="Rooms"
                AccommodationDescription="Comfortably furnished guest rooms designed with warm textures, serene lighting, and thoughtful modern amenities for a deeply restful stay."
                BtnContent="Explore Rooms"
                BtnPath="/accommodation/rooms"
            />
            <RoomTypeCard
                imagePath="/assets/suites/SuitePresentation.jpg"
                imageAlt="Golden Hills Suites"
                AccommodationType="Suites"
                AccommodationDescription="Spacious suites with stylish furnishings, elevated privacy, and generous living areas crafted for guests seeking timeless luxury."
                BtnContent="Explore Suites"
                BtnPath="/accommodation/suites"
            />
        </section>
    )
}

export default RoomType
