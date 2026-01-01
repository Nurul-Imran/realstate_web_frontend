import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className='footer-wrapper'>
            <div className="innerWidth paddings flexCenter footer-container">
                <div className="flexColStart footer-left">
                    <div className="footer-logo">
                        <img src="/logo2.png" alt="Footer Logo" />
                    </div>
                    <p className='secondaryText'>Our vision is to make all people <br />
                    the best place to live for them.</p>
                </div>
                <div className="flexColStart footer-right">
                    <div className="footer-right-title">
                        <h2 className='primaryText'>Information</h2>
                        <p className='secondaryText'>145 New York, FL 5467, USA</p>
                    </div>
                    <ul className="footer-right-menu">
                        <li>Property</li>
                        <li>Services</li>
                        <li>Product</li>
                        <li>About Us</li>
                    </ul>
                </div>
            </div>
        </footer>
    )
}

export default Footer