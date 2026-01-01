import React, { useEffect, useState } from 'react';
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import OutsideClickHandler from 'react-outside-click-handler/build/OutsideClickHandler';
import './Header.css';

const Header = () => {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const getMenuStyles = (showMobileMenu) => {
        if(document.documentElement.clientWidth <= 850){
            return ({
                right: showMobileMenu ? "4rem" : "-100%",
            })
        }
    }
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        }
        window.addEventListener('scroll', handleScroll);
    }, [])
    return (
        <header className={`header-wrapper ${isScrolled ? "scrolled" : ""}`}>
            <div className="flexCenter innerWidth paddings h-container">
                <div className="logo">
                   <a href="/"> <img src="/logo.png" alt="Logo Of The Homyz Website" /></a>
                </div>
                <OutsideClickHandler onOutsideClick={() => setShowMobileMenu(false)}>
                <nav style={getMenuStyles(showMobileMenu)} className="flexCenter h-menu-bar">
                    <ul className='flexCenter h-menu'>
                        <li><a href="#Residencies">Residencies</a></li>
                        <li><a href="#Value">Our Value</a></li>
                        <li><a href="#Contact">Contact Us</a></li>
                        <li><a href="#GetStarted">Get Started</a></li>
                    </ul>
                    <button>Contact</button>
                </nav>
                </OutsideClickHandler>
                <div onClick={() => setShowMobileMenu((prev) => !prev)} className="menu-icon">
                    <HiOutlineMenuAlt3 />
                </div>
            </div>
        </header>
    );
};

export default Header;
