"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function Carousel() {
  const slides = [
    {
      img: "/assets/jaivan.jpg",
      title: "Jaivan Cannon",
      text: `The Jaivan cannon is perhaps the most talked about Cannon in the royal land of Rajasthan (India). The fort was a center of artillery production of the Rajputs. This was the world’s largest cannon on wheels at the time of its construction. The cannon was never really used in the wars.`,
    },
    {
      img: "/assets/sagar-lake.jpg",
      title: "Sagar Lake",
      text: `Sagar Lake is an artificial lake that has been named after Raja Man Singh. This used to be the source of water for the forts of Amber and Jaigarh. The river Dharbawati was dammed to make this beautiful Sagar lake in the royal lap of Amber and Jaipur (Rajasthan). It beholds the beauty of this region.`,
    },
    {
      img: "/assets/hero1.jpg",
      title: "Aaram Bagh",
      text: `As the name suggests this is the place of relaxation at this Rajasthan fort. Aaram bagh is a garden or place meant for the royal family to relax and spend quality time. The forts in India generally accommodate an Aaram bagh. These are beautifully built serene places in form of gardens or porch.`,
    },
  ];

  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        rtl={true}
        dir="rtl"
        autoplay={{ delay: 2000 }}
        style={{ direction: "rtl" }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col-reverse md:flex-row w-full h-full">

    {/* RIGHT YELLOW SECTION */}
              <div className="bg-[#ddaf6c] w-full md:w-1/2 flex flex-col justify-center p-20 text-center">
                <h2 className="font-raleway text-4xl font-bold mb-6">{slide.title}</h2>
                <p className="font-gentium text-white text-xl font-medium leading-relaxed antialiased max-w-xl mx-auto">
                  {slide.text}
                </p>
              </div>



              {/* LEFT GRAY SECTION */}
              <div className="bg-[#f0f0f0] w-full md:w-1/2 flex justify-center items-center py-10">
                <div className="w-64 h-64 rounded-full overflow-hidden flex items-center justify-center border-4 border-white shadow-lg">
                  <Image
                    src={slide.img}
                    alt={slide.title}
                    width={500}
                    height={500}
                    className="object-cover w-full h-full"
                  />
                </div>
              </div>

            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
