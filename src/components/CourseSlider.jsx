import React, { useState, useEffect } from 'react';
import { openWhatsApp } from '../utils/whatsapp';

const CourseSlider = ({ theme }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "BCA - Bachelor of Computer Applications",
      description: "Master the fundamentals of computer science and programming",
      image: "💻",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "BBA - Bachelor of Business Administration",
      description: "Develop leadership skills and business acumen",
      image: "📊",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      title: "BSc - Bachelor of Science",
      description: "Explore scientific principles and research methodologies",
      image: "🔬",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      title: "LLB - Bachelor of Laws",
      description: "Study legal principles and justice system",
      image: "⚖️",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "ITI - Industrial Training Institute",
      description: "Gain practical skills in technical trades",
      image: "🔧",
      color: "from-indigo-500 to-blue-500"
    },
    {
      id: 6,
      title: "10th & 12th Board Preparation",
      description: "Excel in your board examinations with expert guidance",
      image: "📝",
      color: "from-teal-500 to-green-500"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className={`py-16 px-4 ${
      theme === 'dark' ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className={`text-4xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Our Featured Courses
          </h2>
          <p className={`text-xl ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Discover the perfect course to advance your career
          </p>
        </div>

        {/* Slider Container */}
        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={slide.id} className="w-full flex-shrink-0">
                  <div className={`bg-gradient-to-r ${slide.color} p-12 text-white min-h-[400px] flex items-center`}>
                    <div className="w-full text-center">
                      <div className="text-8xl mb-6 animate-bounce-slow">
                        {slide.image}
                      </div>
                      <h3 className="text-3xl font-bold mb-4">
                        {slide.title}
                      </h3>
                      <p className="text-xl mb-8 opacity-90">
                        {slide.description}
                      </p>
                      <button
                        onClick={() => openWhatsApp(`I want to know more about ${slide.title}`)}
                        className="px-8 py-3 bg-white text-gray-800 font-semibold rounded-full hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
                      >
                        Get Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className={`absolute left-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
              theme === 'dark' 
                ? 'bg-gray-700 text-white hover:bg-gray-600' 
                : 'bg-white text-gray-800 hover:bg-gray-50'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className={`absolute right-4 top-1/2 transform -translate-y-1/2 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 ${
              theme === 'dark' 
                ? 'bg-gray-700 text-white hover:bg-gray-600' 
                : 'bg-white text-gray-800 hover:bg-gray-50'
            }`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-primary-500 scale-125'
                    : theme === 'dark'
                    ? 'bg-gray-600 hover:bg-gray-500'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseSlider;