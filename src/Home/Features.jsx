import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 bg-light">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <h1 className="text-4xl md:text-5xl font-bold text-dark mb-6">
              Beautiful Design for <span className="text-primary">Digital Agency</span>
            </h1>
            <p className="text-gray-600 mb-8 text-lg">
              We are a creative agency specializing in UI/UX design, development and strategy.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="bg-primary text-white px-8 py-3 rounded-md hover:bg-blue-600 transition">
                Get Started
              </button>
              <button className="border border-primary text-primary px-8 py-3 rounded-md hover:bg-primary hover:text-white transition">
                Learn More
              </button>
            </div>
          </div>
          <div className="md:w-1/2">
            <img 
              src="https://pixio.dexignzone.com/tailwind/images/hero-img.png" 
              alt="Hero" 
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;