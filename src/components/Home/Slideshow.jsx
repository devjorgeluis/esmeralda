import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import ImgBanner1 from "/src/assets/img/banner1.png";
import ImgBanner2 from "/src/assets/img/banner2.webp";
import ImgBanner3 from "/src/assets/img/banner3.webp";
import ImgBanner4 from "/src/assets/img/banner4.png";
import ImgBanner5 from "/src/assets/img/banner5.webp";
import ImgBanner6 from "/src/assets/img/banner6.webp";

const Slideshow = () => {
  const swiperRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { id: 0, image: ImgBanner1 },
    { id: 1, image: ImgBanner2 },
    { id: 2, image: ImgBanner3 },
    { id: 3, image: ImgBanner4 },
    { id: 4, image: ImgBanner5 },
    { id: 5, image: ImgBanner6 },
  ];

  const handleSlideChange = (swiper) => {
    setCurrentSlide(swiper.realIndex);
  };

  const handleIndicatorClick = (index) => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideToLoop(index);
    }
  };

  return (
    <div id="header-lobby" className="animated-background">
      <div className="carousel">
        <Swiper
          ref={swiperRef}
          modules={[Autoplay]}
          slidesPerView={1}
          centeredSlides={true}
          spaceBetween={0}
          loop={true}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          onSlideChange={handleSlideChange}
          className="swiper-wrapper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id} className="swiper-slide">
              <div className="view jarallax">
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

        <ol className="carousel-indicators">
          {slides.map((slide, index) => (
            <li
              key={slide.id}
              data-target="#header-lobby-carousel"
              data-slide-to={index}
              className={currentSlide === index ? "active" : ""}
              onClick={() => handleIndicatorClick(index)}
              style={{ cursor: 'pointer' }}
            ></li>
          ))}
        </ol>
      </div>
    </div>
  );
};

export default Slideshow;