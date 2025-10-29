import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedCounter from '../components/AnimatedCounter';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const EarthBrandLogo = () => (
  <div className="flex items-center justify-center space-x-2 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-700 dark:text-green-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zM17.99 9.21c-.13.58-.21 1.17-.21 1.79 0 4.08-3.05 7.44-7 7.93V18c0-1.1-.9-2-2-2v-1l-4.79-4.79C4.79 9.83 5.38 9 6.24 9h11.75c.01 0 .01.01 0 0z"/>
    </svg>
    <span className="text-2xl font-bold text-gray-700 dark:text-gray-300">EarthBrand</span>
  </div>
);


const HomePage = () => {
  useScrollAnimation();
  
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white bg-royal-blue overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gold/20 rounded-full animate-float opacity-50"></div>
          <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-white/20 rounded-full animate-float animation-delay-3000 opacity-50"></div>
          <div className="absolute bottom-1/4 left-1/3 w-24 h-24 bg-gold/20 rounded-full animate-float animation-delay-5000 opacity-50"></div>
        </div>
        <div className="relative z-10 text-center p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Connecting Markets, <span className="text-gold">Building Futures</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-200 mb-8 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Arad Branding is your premier partner for import and trade between Iran and Pakistan, delivering quality products with unparalleled professionalism.
          </p>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link to="/contact" className="inline-block bg-gold text-royal-blue font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
              Contact Us for Business Deals
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-royal-blue dark:text-white scroll-animation">Our Core Services</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto scroll-animation">We provide comprehensive solutions to meet all your trading needs.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg scroll-animation">
                <CheckCircleIcon />
                <h3 className="text-xl font-semibold mt-4 text-royal-blue dark:text-white">Construction Materials</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Supplying top-grade materials for projects of any scale.</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg scroll-animation" style={{transitionDelay: '100ms'}}>
                <CheckCircleIcon />
                <h3 className="text-xl font-semibold mt-4 text-royal-blue dark:text-white">Industrial Goods</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Powering industries with reliable machinery and parts.</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg scroll-animation" style={{transitionDelay: '200ms'}}>
                <CheckCircleIcon />
                <h3 className="text-xl font-semibold mt-4 text-royal-blue dark:text-white">Food & Agriculture</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Trading premium agricultural products and processed foods.</p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg scroll-animation" style={{transitionDelay: '300ms'}}>
                <CheckCircleIcon />
                <h3 className="text-xl font-semibold mt-4 text-royal-blue dark:text-white">Household Items</h3>
                <p className="mt-2 text-gray-600 dark:text-gray-400">Importing quality consumer goods for everyday life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Counter Section */}
      <section className="py-20 bg-royal-blue text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="scroll-animation">
              <h3 className="text-5xl font-extrabold text-gold"><AnimatedCounter target={1000} />+</h3>
              <p className="mt-2 text-lg">Successful Imports</p>
            </div>
            <div className="scroll-animation" style={{transitionDelay: '100ms'}}>
              <h3 className="text-5xl font-extrabold text-gold"><AnimatedCounter target={50} />+</h3>
              <p className="mt-2 text-lg">Product Categories</p>
            </div>
            <div className="scroll-animation" style={{transitionDelay: '200ms'}}>
              <h3 className="text-5xl font-extrabold text-gold"><AnimatedCounter target={8} />+</h3>
              <p className="mt-2 text-lg">Years of Experience</p>
            </div>
          </div>
        </div>
      </section>

       {/* Founder Section */}
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/3 text-center md:text-left scroll-animation">
              <img src="https://images.pexels.com/photos/819530/pexels-photo-819530.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="Ziya, Founder & CEO" className="w-64 h-64 mx-auto md:mx-0 rounded-full object-cover border-4 border-gold shadow-lg" />
            </div>
            <div className="md:w-2/3 scroll-animation" style={{transitionDelay: '100ms'}}>
                <h4 className="text-lg font-semibold text-gold">Founder & CEO</h4>
                <h2 className="text-3xl md:text-4xl font-bold text-royal-blue dark:text-white mt-2">Ziya</h2>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
                    "Our mission is to bridge the economic gap between Iran and Pakistan through fair, efficient, and reliable trade. We are committed to building lasting partnerships based on trust and mutual success."
                </p>
                <Link to="/about" className="mt-6 inline-block text-gold font-semibold hover:underline">
                    Learn More About Our Story &rarr;
                </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Brands Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-royal-blue dark:text-white scroll-animation">Our Featured Brands</h2>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto scroll-animation">We partner with the best to deliver unparalleled quality.</p>
            </div>
            <div className="flex justify-center scroll-animation">
                <EarthBrandLogo />
            </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;