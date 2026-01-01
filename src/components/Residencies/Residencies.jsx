import React from "react";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { MdKeyboardArrowRight, MdKeyboardArrowLeft } from "react-icons/md";
import "swiper/css";

import "./Residencies.css";
import sliderData from "../../utils/slider.json";

const Residencies = () => {
  return (
    <section className="residencies-wrapper" id="Residencies">
      <div className="innerWidth paddings residencies-container">
        <div className="residencies-top-content">
          <span className="orangeText">Best Choices</span>
          <h2 className="primaryText">Popular Residencies</h2>
        </div>
        <div className="residencies-cards">
          <Swiper
            className="swiper"
            spaceBetween={35}
            breakpoints={{
              480: {
                slidesPerView: 1,
              },
              600: {
                slidesPerView: 2,
              },
              850: {
                slidesPerView: 3,
              },
              1100: {
                slidesPerView: 4,
              },
            }}
          >
            {/* Custom buttons */}
            <SlidersButton />

            {sliderData.map((singleSlider, index) => {
              return (
                <SwiperSlide key={index}>
                  <div className="flexColStart r-card">
                    <div className="r-card-img">
                      <img src={singleSlider.image} alt={singleSlider.name} />
                    </div>
                    <div className="r-card-content">
                      <span className="card-price">
                        <span style={{ color: "orange" }}>$</span>
                        {singleSlider.price}
                      </span>
                      <h3 className="primaryText card-name">
                        {singleSlider.name}
                      </h3>
                      <p className="secondaryText card-detail">
                        {singleSlider.detail}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

export default Residencies;

// SlidersButton component
const SlidersButton = () => {
  const swiper = useSwiper();
  return (
    <div className="sliders-button">
      <button onClick={() => swiper.slidePrev()}>
        <MdKeyboardArrowLeft />
      </button>
      <button onClick={() => swiper.slideNext()}>
        <MdKeyboardArrowRight />
      </button>
    </div>
  );
};
