"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

export default function TestimonialCarousel() {
  const slides = [
       {
      text: `As the name suggests this is the place of relaxation at this Rajasthan fort. Aaram bagh is a garden or place meant for the royal family to relax and spend quality time. The forts in India generally accommodate an Aaram bagh. These are beautifully built serene places in form of gardens or porch.`,
      img: "/assets/hero1.jpg",
      name: "Aaram Bagh",
    },
    {
      text: `Sagar Lake is an artificial lake that has been named after Raja Man Singh. This used to be the source of water for the forts of Amber and Jaigarh. The river Dharbawati was dammed to make this beautiful Sagar lake in the royal lap of Amber and Jaipur (Rajasthan). It beholds the beauty of this region.`,
      img: "/assets/hero1.jpg",
      name: "Sagar Lake",
    },
    {
      text: `The Jaivan cannon is perhaps the most talked about Cannon in the royal land of Rajasthan (India). The fort was a center of artillery production of the Rajputs. This was the world’s largest cannon on wheels at the time of its construction. The cannon was never really used in the wars.`,
      img: "/assets/hero2.jpg",
      name: "Jaivan Cannon",
    },
  ];

  return (
    <div className="w-full bg-[#e1b97e] py-16">
      <Swiper
        modules={[Autoplay, Pagination]}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 3000 }}
        // pagination={{ clickable: true }}
        rtl={true}
        dir="rtl"
        style={{ direction: "rtl" }}
      >
        {slides.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="flex flex-col items-center text-center max-w-5xl mx-auto px-4">

              {/* Big Text */}
              <p className="text-white text-2xl md:text-3xl leading-relaxed font-gentium">
                 {item.text} 
              </p>

              {/* Image */}
              <div className="mt-10 w-24 h-24 rounded-full overflow-hidden shadow-lg">
                <Image
                  src={item.img}
                  alt={item.name}
                  width={300}
                  height={300}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Name */}
              <p className="mt-4 text-white text-lg">— {item.name}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
