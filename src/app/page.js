import Image from "next/image";
import Hero from "@/app/components/hero";
import DualCarousel from "@/app/components/dualcarousel";

export default function Home() {
  return (
 <>
 {/*============= Hero Section=============== */}
 <Hero />

 {/*============= About Section=============== */}
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        {/* Heading */}
        <h2 className="font-raleway text-3xl md:text-4xl font-semibold text-gray-900">
          About Jaigarh Fort
        </h2>
        <div className="w-20 h-1 bg-yellow-500 mx-auto mt-2 mb-12"></div>

        {/* Grid Section */}
        <div className="font-raleway grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Card 1 */}
          <div className="flex flex-col items-center">
            <div className="w-40 h-28 relative mb-4">
              <Image
                src="/assets/Stunning-View-sepia.jpg"   
                alt="Stunning View"
                fill
                className="object-cover rounded"
              />
            </div>

            <h3 className="text-xl font-semibold mb-2">Stunning View</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Situated at a height on the hills of Aravali the Jaigarh fort
              provides a picturesque view. The high walls of the fort give a
              magical appeal to the entire area.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center">
            <div className="w-40 h-28 relative mb-4">
              <Image
                src="/assets/unending-walls.jpg"
                alt="Unending Walls"
                fill
                className="object-cover rounded"
              />
            </div>

            <h3 className="text-xl font-semibold mb-2">Unending Walls</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Forts are meant to be massive in structure and hence their walls 
              are the major attractions. The unending walls of the forts of 
              Rajasthan have their own story.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center">
            <div className="w-40 h-28 relative mb-4">
              <Image
                src="/assets/Museum.jpg"
                alt="Museum"
                fill
                className="object-cover rounded"
              />
            </div>

            <h3 className="text-xl font-semibold mb-2">Museum</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              Such royal history deserves to be displayed in a museum. The 
              Jaigarh fort museum hosts vintage artifacts and some interesting 
              hand-drawn plans of nearby places.
            </p>
          </div>

        </div>
      </div>
    </section>

{/*=============== Carousel section=============== */}
<DualCarousel />

 {/*============= Nearby attractions section=============== */}
   <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-900">
          Near By Attractions
        </h2>
        <div className="w-20 h-1 bg-yellow-500 mx-auto mt-2 mb-12"></div>

        {/* Grid */}
        <div className="font-raleway grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Card 1 */}
          <div className="flex flex-col items-center">
            <div className="w-full h-56 relative mb-4">
              <Image
                src="/assets/amerfort.jpg"  
                alt="Amber Fort"
                fill
                className="object-cover rounded"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Amber Fort
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              The Amber fort is a major tourist attraction of Rajasthan. It is
              dramatic and magnificent in all sense.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col items-center">
            <div className="w-full h-56 relative mb-4">
              <Image
                src="/assets/NahargarhFort.jpg"
                alt="Nahargarh Fort"
                fill
                className="object-cover rounded"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nahargarh Fort
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Yet another protector on the same belt of Aravali, the Nahargarh
              fort gives an awe-stuck view of the pink city.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col items-center">
            <div className="w-full h-56 relative mb-4">
              <Image
                src="/assets/Kanak.jpg"
                alt="Kanak Ghati"
                fill
                className="object-cover rounded"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Kanak Ghati
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Live examples of royal construction, Kanak Ghati is a garden built
              for the royal families.
            </p>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col items-center">
            <div className="w-full h-56 relative mb-4">
              <Image
                src="/assets/Jal-Mahal.jpg"
                alt="Jal Mahal"
                fill
                className="object-cover rounded"
              />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Jal Mahal
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Palace built in the middle of a lake. That’s how it is called the
              Jal Mahal. It is absolutely stunning in all its senses.
            </p>
          </div>

        </div>
      </div>
    </section>
 
 </>
  );
}
