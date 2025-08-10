import React, { useState, useEffect } from 'react';
import { openWhatsApp } from '../utils/whatsapp';

const PromoSlider = ({ theme }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: "B.A, B.Sc, B.Com - Admissions Open",
      description: "Last Date of Admission: 7/8/2024 - Contact Faizan Sir",
      image: "/images/img1.jpeg",
      alt: "Philosophia Study Point - B.A, B.Sc, B.Com Admissions"
    },
    {
      id: 2,
      title: "Expert Guidance by Faizan Sir",
      description: "Comprehensive guidance for B.A, B.Sc, B.Com, B.A LLB, BCA and more",
      image: "/images/img2.jpeg",
      alt: "Faizan Sir - Expert Faculty at Philosophia Study Point"
    },
    {
      id: 3,
      title: "College & School Section",
      description: "Assistance for College courses and Guidance for 9th-12th classes",
      image: "/images/img3.jpeg",
      alt: "Philosophia Study Point - College and School Section"
    },
    {
      id: 4,
      title: "Admissions Open 2024-25",
      description: "B.A, B.Sc (ZBC/PCM), B.Com - Enroll Now!",
      image: "/images/img4.jpeg",
      alt: "Philosophia Study Point - Admissions Open 2024-25"
    },
    {
      id: 5,
      title: "Raja Mahendra Pratap University",
      description: "Best Choice for Best Students - Scholarship up to 99%",
      image: "/images/img5.jpeg",
      alt: "Raja Mahendra Pratap University - College Education"
    },
    {
      id: 6,
      title: "Apply Online - Admissions Open",
      description: "B.A, B.Sc, B.Com - Last Date: 07/08/2024",
      image: "/images/img6.jpeg",
      alt: "Apply Online - Admissions Open 2024-25"
    },
    {
      id: 7,
      title: "Quality Education at Philosophia",
      description: "Expert Faculty with Ph.D, M.A, B.A from AMU",
      image: "/images/img7.jpeg",
      alt: "Philosophia Study Point - Quality Education"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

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

  const handleContactClick = (slideTitle) => {
    openWhatsApp(`Hello! I'm interested in ${slideTitle}. Please provide more details.`);
  };

  return (
    <section className={`py-8 md:py-16 px-4 ${
      theme === 'dark' ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="container mx-auto">
        <div className="text-center mb-8 md:mb-12">
          <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Our Promotional Gallery
          </h2>
          <p className={`text-lg md:text-xl ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Discover our latest courses and admission opportunities
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {slides.map((slide, index) => (
                <div key={slide.id} className="w-full flex-shrink-0">
                  <div className="relative">
                    <div className="relative w-full h-[400px] md:h-[600px] lg:h-[700px]">
                      <img
                        src={slide.image}
                        alt={slide.alt}
                        className="w-full h-full object-cover bg-gray-100 rounded-lg"
                        loading={index === 0 ? "eager" : "lazy"}
                        onError={(e) => {
                          console.log('Image failed to load:', slide.image);
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                      {/* Fallback content if image fails to load */}
                      <div className="hidden w-full h-full bg-gradient-to-br from-primary-500 to-secondary-500 items-center justify-center text-white text-center p-8 rounded-lg">
                        <div>
                          <div className="text-6xl mb-4">📚</div>
                          <h3 className="text-2xl md:text-4xl font-bold mb-4">{slide.title}</h3>
                          <p className="text-lg md:text-xl opacity-90">{slide.description}</p>
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 text-white">
                      <div className="max-w-4xl mx-auto text-center">
                        <h3 className="text-xl md:text-3xl font-bold mb-2 md:mb-4 drop-shadow-lg">
                          {slide.title}
                        </h3>
                        <p className="text-sm md:text-lg mb-4 md:mb-6 opacity-90 drop-shadow-lg">
                          {slide.description}
                        </p>
                        <button
                          onClick={() => handleContactClick(slide.title)}
                          className="px-4 md:px-8 py-2 md:py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg text-sm md:text-base"
                        >
                          📱 Contact on WhatsApp
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className={`absolute left-2 md:left-4 top-1/2 transform -translate-y-1/2 p-2 md:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10 ${
              theme === 'dark' 
                ? 'bg-gray-700/80 text-white hover:bg-gray-600/80' 
                : 'bg-white/80 text-gray-800 hover:bg-white/90'
            }`}
          >
            <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextSlide}
            className={`absolute right-2 md:right-4 top-1/2 transform -translate-y-1/2 p-2 md:p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10 ${
              theme === 'dark' 
                ? 'bg-gray-700/80 text-white hover:bg-gray-600/80' 
                : 'bg-white/80 text-gray-800 hover:bg-white/90'
            }`}
          >
            <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="flex justify-center mt-6 md:mt-8 space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-primary-500 scale-125'
                    : theme === 'dark'
                    ? 'bg-gray-600 hover:bg-gray-500'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <div className={`text-center mt-4 text-sm ${
            theme === 'dark' ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {currentSlide + 1} / {slides.length}
          </div>
        </div>

        <div className="text-center mt-8 md:mt-12">
          <button
            onClick={() => openWhatsApp('Hello! I want to know more about admissions and courses at Philosophia Study Point.')}
            className="px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold rounded-full transform hover:scale-105 transition-all duration-300 shadow-lg text-sm md:text-base"
          >
            📱 Get More Information on WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default PromoSlider;