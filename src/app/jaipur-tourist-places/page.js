import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import SingleCarousel from '@/app/components/singlecarousel'

const page = () => {
  return (
    <>
    {/*================= Intro Section ================*/}
<section className='text-center pt-12 pb-6 font-raleway'>
    <h2 className='text-3xl md:text-4xl text-gray-900 font-semibold mt-16'>
       Jaipur Tourist Places Near Jaigarh Fort
    </h2>
    <div className='w-40 mx-auto mt-4 border-b-2 border-yellow-500'></div>
</section>
    
 <div className='max-w-5xl w-full mx-auto px-6 font-raleway'>
    <p>Rajasthan tourism and Jaipur tourism are probably one of the world’s most famous tourism plans. Indian is the land of heroic <Link href="about-jaigarhfort" className='font-semibold text-blue-600 hover:text-blue-700 hover:underline'>history,</Link> invaders and travelers all across the world have left the land of India with rich culture. While you are looking for Jaipur tourist places, Nahargarh fort, Amber fort should be in your top charts.</p>

    <p className='mt-4'>This belt of the aravalli range is sure to mesmerize you. The entire range of the serene aravali is home to Jaipur tourist places. Forts and palaces that once were home to the royal families of Rajasthan (India) are now open for tourists.There is a huge amount of revenue generated through the tourism of Jaipur and Rajasthan.</p>
</div>   


    {/*================= circular cards ===============*/}
        <section className="w-full max-w-7xl mx-auto px-6 md:px-16 py-12 font-raleway">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-18">

        {/* Amber Fort */}
        <div className=" text-center ">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Amber Fort</h2>

          <div className="flex justify-center items-center mb-6">
            <div className="w-48 h-48 rounded-full overflow-hidden">
              <Image
                src="/assets/amerfort.jpg"
                alt="Amber Fort"
                width={300}
                height={300}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
           When you see a wonderful structure overlooking the Maota Lake near Jaipur you know you are seeing the most beautiful of all the Amber fort. This fort is an epic example of Hindu elements built in the most artistic manner. The Amber fort is an eye candy and to describe it in certain words needs 100 percent justification.
          </p>

          <ul className="text-left text-gray-700 space-y-3 list-disc list-inside">
            <li>It is situated at an elevated hilly range. Stair cases and drive ways are both available to climb the fort.</li>
            <li>One can take the Uber famous Elephant ride to reach the fort.</li>
            <li>Light and sound shows are organized every evening to describe the wonderful history of the fort.</li>
            <li>Sheesh Mahal (Mirror palace) is a major attraction inside the palace.</li>
            <li>The view down the lake Maota and aravali range is sure to make your heart skip a beat.</li>
          </ul>
        </div>

        {/* Nahargarh Fort */}
        <div className=" text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Nahargarh Fort</h2>

          <div className="flex justify-center items-start mb-6">
            <div className="w-48 h-48 rounded-full overflow-hidden">
              <Image
                src="/assets/cirnahargarh.jpg"
                alt="Nahargarh Fort"
                width={300}
                height={300}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
           Probably the most loved destination in Jaipur is the Nahargarh fort. The literal crown of Jaipur tourism is this fort which is mostly the highest point of city of Jaipur. The way up to the Bastion of the Nahargarh fort is enthralling in all sense. The scenic view of the pink city from the elevated way of the Nahargarh fort is photogenic and heart taking.
          </p>

          <ul className="text-left text-gray-700 space-y-3 list-disc list-inside">
            <li>Some of the famous movies have depicted the Nahargarh fort and hence it has gained more popularity amongst youngsters.</li>
            <li>Exclusive restaurant at the top serves you delicacy and scenic beauty.</li>
            <li>Nahargarh literally means abode of tigers which is true to its defensive ring.</li>
            <li>This is an important amongst Jaipur tourist places.</li>
            <li>The place is famous for its view of the city especially at sun set and night lights.</li>
          </ul>
        </div>

      </div>
    </section>


   {/*================= second row circular cards ===============*/}
     <section className="w-full max-w-7xl mx-auto px-6 md:px-16 py-12 font-raleway">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-18">

        {/* Amber Fort */}
        <div className=" text-center ">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Kanak Ghati</h2>

          <div className="flex justify-center items-center mb-6">
            <div className="w-48 h-48 rounded-full overflow-hidden">
              <Image
                src="/assets/cirkanakghati.jpg"
                alt="Kanak Ghati"
                width={300}
                height={300}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            A live example of the royal gardens is the Kanak Ghati. The Kanak Ghati is one of the most amazing Jaipur tourist places. The foreign tourists who come for Jaipur tourism to this superbly built garden find it enriched of Indian values and culture.  
          </p>

         <p className='text-gray-600 mb-4'>
         Also called as Kanak Vrindavan this is the most beautiful garden of the <Link href='https://en.wikipedia.org/wiki/Jaipur' rel="noopener noreferrer" target='_blank' className='font-semibold text-blue-600 hover:text-blue-700 hover:underline'>Pink city.</Link> Vrindavan is a place known for lord Krishna and its close resemblance makes it to be called Kanak Vrindavan.
         </p>

         <p className='text-gray-600 mb-4'>While sloping down from Nahargarh fort one can visit the beautiful place.</p>
         
        </div>

        {/* Nahargarh Fort */}
        <div className=" text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Jal Mahal</h2>

          <div className="flex justify-center items-start mb-6">
            <div className="w-48 h-48 rounded-full overflow-hidden">
              <Image
                src="/assets/cirjalmahal.jpg"
                alt="Jal Mahal"
                width={300}
                height={300}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
           Right at the middle of the Man Sagar lake stands the serene Jal Mahal (Water palace). The site looks its best during the monsoon. With dark clouds hovering above the Aravali range and boats commuting to the Jal mahal it becomes absolutely picturesque.
          </p>

       <p className='text-gray-600 leading-relaxed mb-4'>
One can reach the palace through boats. However people like to watch the palace from a distant railing along the main road.
       </p>

             <ul className="text-left text-gray-600 space-y-3 list-disc list-inside">
            <li>Feeding the fishes of the lake is an interesting activity here.</li>
         
          </ul>
        </div>

      </div>
    </section>


    {/* Text Carousel */}
    <SingleCarousel />
    </>
  )
}

export default page