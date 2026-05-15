import { useContext, useCallback, useRef, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../AppContext";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const HotGameSlideshow = ({ games, name, title, length, onGameClick, loadMoreContent, link }) => {
    const { contextData } = useContext(AppContext);
    const navigate = useNavigate();
    const swiperRef = useRef(null);
    const prevRef = useRef(null);
    const nextRef = useRef(null);
    const [isPrevDisabled, setIsPrevDisabled] = useState(true);
    const [isNextDisabled, setIsNextDisabled] = useState(false);

    const handleGameClick = (game, isDemo = false) => {
        if (onGameClick) {
            onGameClick(game, isDemo);
        }
    };

    const handleNext = useCallback(() => {
        if (!swiperRef.current?.swiper || isNextDisabled) return;
        swiperRef.current.swiper.slideNext();
    }, [isNextDisabled]);

    const handlePrev = useCallback(() => {
        if (!swiperRef.current?.swiper || isPrevDisabled) return;
        swiperRef.current.swiper.slidePrev();
    }, [isPrevDisabled]);

    const updateNavigationState = useCallback(() => {
        if (!swiperRef.current?.swiper) return;

        const swiper = swiperRef.current.swiper;
        setIsPrevDisabled(swiper.isBeginning);
        setIsNextDisabled(swiper.isEnd);
    }, []);

    useEffect(() => {
        if (!swiperRef.current?.swiper) return;

        const swiper = swiperRef.current.swiper;

        updateNavigationState();

        swiper.on("slideChange", updateNavigationState);
        swiper.on("reachBeginning", () => setIsPrevDisabled(true));
        swiper.on("reachEnd", () => setIsNextDisabled(true));
        swiper.on("fromEdge", () => {
            setIsPrevDisabled(false);
            setIsNextDisabled(false);
        });

        return () => {
            swiper.off("slideChange", updateNavigationState);
            swiper.off("reachBeginning", () => setIsPrevDisabled(true));
            swiper.off("reachEnd", () => setIsNextDisabled(true));
            swiper.off("fromEdge", () => {
                setIsPrevDisabled(false);
                setIsNextDisabled(false);
            });
        };
    }, [updateNavigationState]);

    useEffect(() => {
        setTimeout(updateNavigationState, 100);
    }, [games, updateNavigationState]);

    return (
        <section className="livecasino-lobby col-12 order-4 mt-5">
            <div className="section team-section wow fadeIn d-flex align-items-center justify-content-between">
                <h3 className="text-left mt-0 mb-0 h1 category-title">{title}</h3>
                {
                    link ? <div className="load-more" onClick={() => navigate(link)}>Ver todos</div> : 
                    loadMoreContent && <div className="load-more" onClick={loadMoreContent}>Ver todos</div>
                }
            </div>
            <div className="swiper-container swiper-livecasino swiper-initialized swiper-horizontal">
                <div
                    className={`swiper-button-prev ${isPrevDisabled ? "d-none" : ""}`}
                    onClick={handlePrev}
                    role="button"
                    tabIndex={0}
                    aria-disabled={isPrevDisabled}
                >
                    <i className="fa fa-solid fa-chevron-left"></i>
                </div>
                <div
                    className={`swiper-button-next ${isNextDisabled ? "d-none" : ""}`}
                    onClick={handleNext}
                    role="button"
                    tabIndex={0}
                    aria-disabled={isNextDisabled}
                >
                    <i className="fa fa-solid fa-chevron-right"></i>
                </div>

                <Swiper
                    ref={swiperRef}
                    modules={[Navigation]}
                    spaceBetween={20}
                    slidesPerView={5.5}
                    breakpoints={{
                        320: { slidesPerView: 2.7, spaceBetween: 20 },
                        768: { slidesPerView: 4.5, spaceBetween: 30 },
                        1200: { slidesPerView: length ? 7.5 : 5.5, spaceBetween: 40 },
                    }}
                    navigation={{
                        prevEl: prevRef.current,
                        nextEl: nextRef.current,
                    }}
                    className="swiper-wrapper"
                    onInit={updateNavigationState}
                >
                    {games.slice(0, 20)?.map((game, index) => (
                        <SwiperSlide
                            key={`hot-${title}-${name}-${game.id ?? index}-${index}`}
                            className="swiper-slide hot-slide"
                        >
                            <img 
                                src={game.image_local !== null ? contextData.cdnUrl + game.image_local : game.image_url} 
                                className="img-fluid img-fluid z-depth-4 cursor-pointer link-item"
                                onClick={() => handleGameClick(game)}
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default HotGameSlideshow;
