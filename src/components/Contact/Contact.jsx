import React from "react";
import { FaPhone, FaRegMessage, FaRocketchat } from "react-icons/fa6";

import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact-wrapper" id="Contact">
      <div className="innerWidth flexCenter paddings contact-container">
        <div className="contact-left">
          <div className="flexColStart contact-left-upper">
            <span className="orangeText">Our Contact Us</span>
            <h2 className="primaryText">Easy to contact us</h2>
            <p className="secondaryText">
              We always ready to help by providijng the best services for you.
              We beleive a good blace to live can make your life better
            </p>
          </div>
          <div className="flexColStart contact-left-lower">
            <div className="flexColStart contact-box-row">
              <div className="flexColStart contact-box">
                <div className="flexStart contact-box-content">
                  <div className="flexCenter contact-box-icon">
                    <FaPhone />
                  </div>
                  <div className="contact-box-info">
                    <h3 className="primaryText">Call</h3>
                    <span className="secondaryText">021 123 145 14</span>
                  </div>
                </div>
                <button>Call now</button>
              </div>
              <div className="flexColStart contact-box">
                <div className="flexStart contact-box-content">
                  <div className="flexCenter contact-box-icon">
                    <FaRocketchat />
                  </div>
                  <div className="contact-box-info">
                    <h3 className="primaryText">Chat</h3>
                    <span className="secondaryText">021 123 145 14</span>
                  </div>
                </div>
                <button>Chat now</button>
              </div>
            </div>
            <div className="flexColStart contact-box-row">
              <div className="flexColStart contact-box">
                <div className="flexStart contact-box-content">
                  <div className="flexCenter contact-box-icon">
                    <FaRocketchat />
                  </div>
                  <div className="contact-box-info">
                    <h3 className="primaryText">Video Call</h3>
                    <span className="secondaryText">021 123 145 14</span>
                  </div>
                </div>
                <button>Video Call now</button>
              </div>
              <div className="flexColStart contact-box">
                <div className="flexStart contact-box-content">
                  <div className="flexCenter contact-box-icon">
                    <FaRegMessage />
                  </div>
                  <div className="contact-box-info">
                    <h3 className="primaryText">Message</h3>
                    <span className="secondaryText">021 123 145 14</span>
                  </div>
                </div>
                <button>Message now</button>
              </div>
            </div>
          </div>
        </div>
        <div className="contact-right">
          <div className="contact-right-image">
            <img src="/contact.jpg" alt="Image Of Contact Section" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
