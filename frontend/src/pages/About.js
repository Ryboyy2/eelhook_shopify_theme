import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen" data-testid="about-page">
      <div className="hh-container py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-chrome mb-6">
            About HeelHook
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Premium motorcycle heel support engineered for comfort, built for durability.
          </p>
        </div>
        
        <div className="hh-glass p-8 rounded-2xl">
          <h2 className="text-2xl font-semibold text-chrome mb-4">Our Story</h2>
          <p className="text-muted mb-6">
            Born from the need for real comfort on long rides, HeelHook was created by 
            motorcycle enthusiasts who understand the importance of ergonomic support. 
            Made in the USA with aircraft-grade materials, our products are designed 
            to reduce fatigue and enhance your riding experience.
          </p>
          
          <div className="hh-madeusa">
            <span className="dot"></span>
            <span>Proudly Made in USA</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;