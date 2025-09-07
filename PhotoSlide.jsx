 import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

export default function PhotoSlider() {
  return (
    <div className="w-4/5 max-w-4xl mx-auto py-8">
      <Swiper
        modules={[Navigation]}
        navigation
        loop
        spaceBetween={20}
        breakpoints={{
          0: { slidesPerView: 1 },   
          640: { slidesPerView: 2 }, 
          1024: { slidesPerView: 3 } 
        }}
      >
        <SwiperSlide>
          <img src="https://picsum.photos/id/1015/400/300" alt="photo1"
               className="rounded-2xl object-cover w-full h-full" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1016/400/300" alt="photo2"
               className="rounded-2xl object-cover w-full h-full" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1018/400/300" alt="photo3"
               className="rounded-2xl object-cover w-full h-full" />
        </SwiperSlide>
        <SwiperSlide>
          <img src="https://picsum.photos/id/1020/400/300" alt="photo4"
               className="rounded-2xl object-cover w-full h-full" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
} 
