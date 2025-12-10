import Image from 'next/image'
import Link from 'next/link'


const aboutpage = () => {
  return (
    <>
    {/*=============== Intro Section ==================*/}
    <section className='text-center pt-12 pb-6'>
        <div className='max-w-5xl mx-auto'>
            <h2 className='font-raleway text-3xl md:text-4xl text-gray-900 font-semibold mt-16'>
                About Jaigarh Fort
                <span className='block mx-auto w-[10%] h-[2px] bg-yellow-500 mt-4'></span>
            </h2>
        </div>
    </section>


     {/*=============== Circular image section ==============*/}
      <section className="font-raleway w-full px-6 md:px-16 pb-8 pt-2">
      
      {/* Top Paragraph */}
      <div className="text-center max-w-4xl mx-auto text-gray-700 leading-relaxed mb-12">
        <p>
          The greatest canon of those times ‘Jaivana’ is kept in the fort of victory 
          the Jaigarh fort. The Jaigarh fort is a huge and elaborated Jaipur fort. 
          The wonderful fort marks an important milestone in forts of India. 
          The Jaigarh fort history is an enriched story of the royal Rajasthan.
        </p>
        <p className="mt-4">
          It is a well maintained fort that attracts tourists from all over the 
          country and abroad. In the year 1726 Maharaja Jai Singh Ji 2 built 
          this proud structure to safeguard the adjoining forts and palaces of 
          Jaipur, Rajasthan. The fort is situated on the ‘cheel ka teela’ 
          (Hill of eagles) on the Aravali range that surrounds the city of Jaipur.
        </p>
      </div>

      {/* Circle Images */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 place-items-center">
        
        {/* Circle 1 */}
        <div className="w-48 h-48 rounded-full overflow-hidden">
          <Image
            src="/assets/hero1.jpg" 
            alt="Fort Image 1"
            width={300}
            height={300}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Circle 2 */}
        <div className="w-48 h-48 rounded-full overflow-hidden">
          <Image
            src="/assets/hero2.jpg"
            alt="Fort Image 2"
            width={300}
            height={300}
            className="object-cover w-full h-full"
          />
        </div>

        {/* Circle 3 */}
        <div className="w-48 h-48 rounded-full overflow-hidden">
          <Image
            src="/assets/amerfort.jpg"
            alt="Fort Image 3"
            width={300}
            height={300}
            className="object-cover w-full h-full"
          />
        </div>

      </div>
    </section>


     {/*=============== Grey box section ==============*/}
       <div className="font-raleway w-full max-w-6xl mx-auto px-4 py-12 ">
      {/* Section 1: Golden History */}
      <div className="grid md:grid-cols-2 ">
        <div className="space-y-4 bg-[#e3e3e3] p-6">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            The Golden History of Jaigarh
            <div className="w-24 h-0.5 bg-yellow-500 mt-2"></div>
          </h2>
          <p className="text-base text-gray-700">
            The fort is situated at an elevation of about 400 m from the wonderful Amber fort. The Amber is the crowning glory of Jaipur fort and tourism. Since the ancient Indian history has seen many invaders and conquers it was eminent for the rulers then to build forts that would keep their territories safe. The Jaigarh fort history is rich.
          </p>
          <ul className="list-disc pl-6 text-base text-gray-600">
            <li>The Kachhwahas of the 10th century found their empire at Amber. It was earlier known as Dundhar.</li>
            <li>The iron ore mines around the fort made it an important Cannon foundry.</li>
            <li>Mughal emperor <Link href="https://en.wikipedia.org/wiki/Shah_Jahan" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Shah Jahan</Link> contributed towards making it a cannon foundry.</li>
            <li>The ‘Jaivana’ became the biggest cannon on wheels in those days.</li>
          </ul>
        </div>

        {/* Section 2: Scenic View */}
        <div className="space-y-4 bg-[#f0f0f0] p-6">
          <h2 className="text-3xl font-semibold text-gray-900 mb-4">
            Scenic View of the Aravali
            <div className="w-24 h-0.5 bg-yellow-500 mt-2"></div>
          </h2>
          <p className="text-base text-gray-700">
            The Jaigarh fort is situated at a hill top which is higher than the nearby forts. When you climb the fort you can see the entire range of <Link href="https://en.wikipedia.org/wiki/Aravali" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Aravali</Link> in a mesmerizing view. The fort is well maintained and clean to attract sufficient tourists.
          </p>
          <p className="text-base text-gray-700">
            While on a tour of Jaipur Jaigarh is a must visit. The fort has fortified walls of red sand stone spread over a huge area.
          </p>
          <ul className="list-disc pl-6 text-base text-gray-600">
            <li>The Charbagh garden of the Jaigarh fort is a beautiful garden area.</li>
            <li>The Aram mandir built to rest for the royal family is equally beautiful.</li>
            <li>Laxmi vilas, Lalit mandir, Vilas mandir are present in the complex of the Jaipur fort.</li>
          </ul>
        </div>
      </div>
    </div>



    {/*================ Essence of Rajasthan =================*/}
      <div className="font-raleway w-full max-w-5xl mx-auto px-4 py-12 bg-gray-100">
      {/* Section Heading */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">
           The Essence Of Rajasthan
        </h2>
        <hr className="border-t-2 border-yellow-500 w-28 mx-auto" />
        <p className="text-lg text-gray-700 mt-4 leading-8">
          Rajasthan is the land of royal history and its monuments and structures speak volume about ancient time architecture.Forts of India are epic and the Jaigarh fort history is interesting.
The huge architecture of the fort of Rajasthan gives the feel of the royalty, the lavish life style and worth a salute construction.
        </p>
      </div>
    </div>



    {/*=============== Brown Text Strip section ==========*/}
   <div className="">
  {/* Flex container for the three items */}
  <div className="grid sm:grid-cols-1 md:grid-cols-3 font-raleway">
    {/* Card 1: Entry Fee */}
    <div className="bg-[#b39262] text-white p-6 text-center  min-h-[250px] flex flex-col justify-center">
      <p className="text-2xl font-semibold">35 INR Indian, 85 INR Foreigner</p>
      <p className="text-xl font-semibold mt-4">Entry Fee</p>
    </div>

    {/* Card 2: Visiting Hours */}
    <div className="bg-[#bf9c68] text-white p-6 text-center  min-h-[250px] flex flex-col justify-center">
      <p className="text-2xl font-semibold">9 AM – 5 PM</p>
      <p className="text-xl font-semibold mt-4">Visiting Hours</p>
    </div>

    {/* Card 3: Open Days */}
    <div className="bg-[#c9a46e] text-white p-6 text-center  min-h-[250px] flex flex-col justify-center">
      <p className="text-2xl font-semibold">All Days Of Week</p>
      <p className="text-xl font-semibold mt-4">Open</p>
    </div>
  </div>
</div>



     {/*================ Perfect Gateway Section ================*/}
      <div className="w-full max-w-5xl mx-auto px-4 py-12 bg-gray-100 font-raleway">
      {/* Section Heading */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">
          Perfect Getaway
        </h2>
        <hr className="border-t-2 border-yellow-500 w-24 mx-auto" />
        <p className="text-lg text-gray-700 mt-4 leading-8">
          Amber Jaipur belt of Rajasthan is really a treat to visit. It has some of the most important forts of India. The Jaigarh Jaipur fort welcomes its visitors to a belt that accommodates the Amber fort, the Jaigarh Fort, and the <Link href="/jaipur-tourist-places" className='font-semibold text-blue-600 hover:text-blue-700 hover:underline'>Nahargarh fort.</Link> So, a trip to this part is equally enthralling and satisfying.
        </p>
      </div>

      {/* Capsule-style Items */}
      <div className="flex flex-wrap justify-center gap-4">
        <span className="bg-[#ddaf6c] text-white py-2 px-6 rounded-full text-base font-semibold shadow-lg  transition duration-300">
          Amazing water reservoir facilities of the ancient times can be seen in this Jaipur fort.
        </span>
        <span className="bg-[#ddaf6c] text-white py-2 px-6 rounded-full text-base font-semibold shadow-lg  transition duration-300">
          The walls of the fort are an epic example of fortification of structure.
        </span>
        <span className="bg-[#ddaf6c] text-white py-2 px-6 rounded-full text-base font-semibold shadow-lg  transition duration-300">
          Greenery covering the Jaigarh fort is somewhat relaxing in the scorching heat of Rajasthan.
        </span>
        <span className="bg-[#ddaf6c] text-white py-2 px-6 rounded-full text-base font-semibold shadow-lg  transition duration-300">
          The Amber and the Nahargarh fort along with Kanak vrindavan garden make entire Jaipur tourism worth a watch.
        </span>
      </div>
    </div>


    </>
  )
}

export default aboutpage