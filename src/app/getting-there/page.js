import Image from "next/image"
import Link from "next/link"

const gettingtherepage = () => {
  return (
<>
{/*================= Intro Section ================*/}
<section className='text-center pt-12 pb-6 font-raleway'>
    <h2 className='text-3xl md:text-4xl text-gray-900 font-semibold mt-16'>
       Come Jaigarh With Us 
       <span className='block mx-auto w-[10%] h-[2px] bg-yellow-500 mt-4'></span>
    </h2>
</section>

<div className='max-w-5xl w-full mx-auto px-6 font-raleway pb-6'>
    <p>‘Padharo mahre des’ which means welcome to my land is the tag line of <Link href='https://en.wikipedia.org/wiki/Rajasthan' rel="noopener noreferrer" target="_blank" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Rajasthan</Link> attractions. Hospitality is the best at this part of the world. This is the reason why foreign tourists head towards Jaipur <Link href="/jaipur-tourist-places" className="



font-semibold text-blue-600 hover:text-blue-700 hover:underline">tourist attractions</Link> in India much often.</p>

    <p className='mt-4'>Jaipur is the capital city of the State of Rajasthan in India. This pink city is home to maximum Rajasthan attractions and Places in Jaipur have that charm of the soil of Rajasthan. One of the most ethnic cities in the country Jaipur is popularly known as the Pink city. For the use of pink stones and entire city once painted in Pink to welcome the guests.</p>
</div>


{/*================= Text and Image section ===============*/}
 <section className="w-full bg-[#e7e7e7] py-12 px-4 md:px-12 font-raleway">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT TEXT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
            Reaching the royal land
          </h2>

          <div className="w-20 border-b-2 border-yellow-500 mb-6 rounded-full"></div>

          <p className="text-gray-700 mb-4">
            All major cities are connected to the capital city of Rajasthan.
          </p>

          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>Trains, buses and flights ply between major cities of the country.</li>
            <li>
              The Jaipur Railway station can be reached through your city through
              Indian railways. Reservations in special trains meant for luxury travel to
              royal Rajasthan is also available in Indian railways.
            </li>
            <li>
              Flights connect to the Jaipur International Airport (Sanganer Airport)
              from all major cities and air routes.
            </li>
            <li>
              Buses (state buses) ply to the pink city. The city bus stand is popularly
              known as Sindhi Camp bus stand.
            </li>
          </ul>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full h-auto">
          <Image
            src="/assets/royal.jpg" 
            alt="Rajasthan Fort"
            width={800}
            height={600}
            className="rounded-lg object-cover w-full h-full"
          />
        </div>
      </div>
    </section>


{/*================= Mid section =====================*/}
<section className="w-full bg-white py-16 px-4 md:px-8 font-raleway">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
      Visiting The Rajasthan Attractions Tourist Places
    </h2>

    <div className="mx-auto mt-3 mb-6 h-0.5 w-24 bg-yellow-500 rounded-full"></div>

    <p className="text-gray-600 leading-relaxed">
      Reaching and staying in the city of Jaipur is a sure pleasant experience.
      You are sure to take back books full of memories and a camera loaded with
      stunning pictures. The royalty and ethnic ambience of the city will be a
      once-in-a-lifetime experience.
    </p>

    <p className="mt-4 text-gray-600 leading-relaxed">
      Vibrant colors across the city and the ample range of hotels makes this
      tour even more special. Staying places in Jaipur are many and available at
      all price ranges. Once you are in the beautiful city of Jaipur, don’t miss
      the camel rides — the camel is known as the ship of the desert. Get
      mesmerized by the ethnically decorated camels walking through the lanes of
      the city. You can take a camel ride for a prized memory.
    </p>
  </div>
</section>

{/*================= Image and text section ================*/}
 <section className="w-full bg-[#e7e7e7] py-12 px-4 md:px-12 font-raleway">
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

        {/* LEFT IMAGE */}
        <div className="w-full h-auto">
          <Image
            src="/assets/howtoreach.jpg"
            alt="Jaipur Fort"
            width={800}
            height={600}
            className="rounded-lg object-cover w-full h-full"
          />
        </div>

        {/* RIGHT TEXT */}
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
            How to reach the Jaipur tourist attractions
          </h2>

          <div className="w-20 border-b-2 border-amber-500 mb-6"></div>

          <p className="text-gray-700 mb-4">
            City buses, cabs, tourist buses, double decker Jaipur tourism buses, Rickshaws and 
            privately owned vehicles all are available at your services to roam around the pink city. 
            It is suggested to shield you with hats and scarfs to beat the scorching sun of Rajasthan.
          </p>

          <ul className="list-disc ml-6 space-y-2 text-gray-700">
            <li>City buses and low floor buses take you to the Jaigarh fort.</li>
            <li>
              <Link href="/jaipur-tourist-places" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Amber fort</Link> and{" "}
               <Link href="/jaipur-tourist-places" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Nahargarh fort</Link> are all in the same belt 
              and buses do ply to these destinations of international repute.
            </li>
            <li>
              If you have hired a taxi or a privately owned vehicle you would cut on the time taken by buses.
            </li>
            <li>
              Tourist buses would take you across the city for sight-seeing in the Jaipur tourist attractions.
            </li>
          </ul>
        </div>

      </div>
    </section>

 
</>
)
}

export default gettingtherepage