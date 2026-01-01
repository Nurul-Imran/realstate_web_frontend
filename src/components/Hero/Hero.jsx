import React from 'react';
import { HiLocationMarker } from "react-icons/hi";
import CountUp from 'react-countup';
import { motion } from 'framer-motion';

import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-wrapper">
            <div className="flexCenter innerWidth paddings hero-container">
                <div className="flexColStart hero-left">
                    <div className="hero-title">
                        <motion.h1
                            initial={{y: "2rem", opacity: 0}}
                            animate={{y: 0, opacity: 1}}
                            transition={{duration: 3, type: 'spring'}}
                        >Discover <br /> Most Suitable <br /> Property</motion.h1>
                        <div className="orange-circle" />
                    </div>
                    <div className="secondaryText flexColStart hero-description">
                        <span>Find a variety of properties that suit you very easilty</span>
                        <span>Forget all difficulties in finding a residence for you</span>
                    </div>
                    <div className="flexCenter hero-search">
                        <div className="hero-icon">
                        <HiLocationMarker />
                        </div>
                        <input type="text" />
                        <button>Search</button>
                    </div>
                    <div className="flexCenter hero-counters">
                        <div className="flexColCenter counter">
                            <span>
                                <CountUp start={8800} end={9000} duration={3} />
                                <span>+</span>
                            </span>
                            <span className='secondaryText'>Premium Product</span>
                        </div>
                        <div className="flexColCenter counter">
                            <span>
                                <CountUp start={1800} end={2000} duration={3} />
                                <span>+</span>
                            </span>
                            <span className='secondaryText'>Happy Customer</span>
                        </div>
                        <div className="flexColCenter counter">
                            <span>
                                <CountUp end={28} duration={3} />
                                <span>+</span>
                            </span>
                            <span className='secondaryText'>Awards Winning</span>
                        </div>
                    </div>
                </div>
                <div className="hero-right">
                    <motion.div
                        initial={{x: "4rem", opacity: 0}}
                        animate={{x: 0, opacity: 1}}
                        transition={{duration: 3, type: 'spring'}}
                     className="hero-right-img">
                        <img src="/hero-image.png" alt="Hero Image" />
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default Hero