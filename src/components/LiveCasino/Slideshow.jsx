import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import ImgBanner1 from "/src/assets/img/live-banner1.webp";
import ImgBanner2 from "/src/assets/img/live-banner2.webp";

const LiveCasinoSlideshow = () => {
  const swiperRef = useRef(null);

  const slides = [
    { id: 0, image: ImgBanner1 },
    { id: 1, image: ImgBanner2 },
  ];

  return (
    <div id="header-lobby" className="animated-background">
      <div className="carousel">
        <Swiper
          ref={swiperRef}
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          centeredSlides={true}
          spaceBetween={0}
          loop={true}
          autoplay={{
            delay: 500000,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          className="swiper-wrapper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id} className="swiper-slide">
              <div className="jarallax">
                <img
                  className="jarallax-img"
                  src={slide.image}
                  alt={`Banner ${slide.id + 1}`}
                  title={`Banner ${slide.id + 1}`}
                  loading="lazy"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default LiveCasinoSlideshow;