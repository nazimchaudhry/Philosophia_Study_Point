import React from 'react';
import { openWhatsApp } from '../utils/whatsapp';

const Hero = ({ theme }) => {
  const scrollToCourses = () => {
    const element = document.getElementById('courses');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppClick = () => {
    openWhatsApp('Hello! I want to know more about your courses.');
  };

  return (
    <section id="home" className={`pt-20 pb-16 px-4 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'
    }`}>
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Left Content */}
          <div className="lg:w-1/2 mb-12 lg:mb-0 animate-fade-in">
            <h1 className={`text-4xl md:text-6xl font-bold mb-6 leading-tight ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>
              Welcome to{' '}
              <span className="bg-gradient-to-r from-primary-500 to-secondary-500 bg-clip-text text-transparent">
                Philosophia Study Point
              </span>
            </h1>
            <p className={`text-xl mb-8 leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              Unlock your potential with our comprehensive educational programs. 
              From BCA to ITI, we provide quality education that shapes your future.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={scrollToCourses}
                className="px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-full hover:from-primary-600 hover:to-primary-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Explore Courses
              </button>
              <button
                onClick={handleWhatsAppClick}
                className={`px-8 py-4 font-semibold rounded-full border-2 transition-all duration-300 transform hover:scale-105 ${
                  theme === 'dark'
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                }`}
              >
                Contact Us
              </button>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              {[
                { number: '500+', label: 'Students' },
                { number: '15+', label: 'Courses' },
                { number: '5+', label: 'Years Experience' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-3xl font-bold ${
                    theme === 'dark' ? 'text-primary-400' : 'text-primary-600'
                  }`}>
                    {stat.number}
                  </div>
                  <div className={`text-sm ${
                    theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="lg:w-1/2 flex justify-center animate-slide-up">
            <div className={`relative w-96 h-96 rounded-full overflow-hidden shadow-2xl ${
              theme === 'dark' ? 'bg-gray-700' : 'bg-white'
            }`}>
              <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-secondary-400 opacity-20"></div>
              <div className="flex items-center justify-center h-full">
                <div className="text-center p-8">
                  <div className={`text-6xl mb-4 ${
                    theme === 'dark' ? 'text-primary-400' : 'text-primary-600'
                  }`}>
                    📚
                  </div>
                  <h3 className={`text-2xl font-bold mb-2 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-800'
                  }`}>
                    Quality Education
                  </h3>
                  <p className={`${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    Shaping Bright Futures
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;