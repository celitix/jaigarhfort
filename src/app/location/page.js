import React from 'react'

const locationpage = () => {
  return (
  <>
<div className='flex justify-center items-center py-12 lg:px-16 px-6 bg-white'>
  <h2 className=' text-2xl md:text-4xl font-semibold mt-16 font-raleway'>
    Jaigarh Kila Locations
    <span className='block mx-auto w-[40%] h-[2px] bg-yellow-500 mt-4'></span>
  </h2>
</div>

            



{/* Map section */}
 <div className='flex justify-center items-center pb-12 lg:px-16 px-6 bg-white'>
      <div className='lg:w-[90%] w-full container mx-auto'>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14222.142028468772!2d75.844792!3d26.981605!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db1b1b15f49c7%3A0xbc19c49ec4a15381!2sJaigarh%20Fort!5e0!3m2!1sen!2sus!4v1763963060337!5m2!1sen!2sus" 
            referrerPolicy="no-referrer-when-downgrade"
            width="100%"
            height="400"
            allowFullScreen=""
            loading="lazy"
            className="rounded-2xl border-0"
          ></iframe>
        </div>

      </div>

  </>
  )
}

export default locationpage