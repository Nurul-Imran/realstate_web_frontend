import React from 'react';
import './GetStarted.css';

const GetStarted = () => {
  return (
    <section className='GetStarted-wrapper' id='GetStarted'>
        <div className="innerWidth paddings GetStarted-container">
            <div className="flexColCenter GS-innerContainer">
                <h2 className='primaryText'>Get started with Homyz</h2>
                <p className='secondaryText'>Subscribe and find super attractive price quotes from us. <br />
                Find your residence soon</p>
                <button>Get Started</button>
            </div>
        </div>
    </section>
  )
}

export default GetStarted