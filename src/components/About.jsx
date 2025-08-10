import React from 'react';
import { openWhatsApp } from '../utils/whatsapp';

const About = ({ theme }) => {
  const features = [
    {
      icon: "🎓",
      title: "Expert Faculty",
      description: "Learn from experienced educators with industry expertise"
    },
    {
      icon: "📚",
      title: "Comprehensive Curriculum",
      description: "Updated course content aligned with current industry standards"
    },
    {
      icon: "💡",
      title: "Practical Learning",
      description: "Hands-on experience with real-world projects and case studies"
    },
    {
      icon: "🏆",
      title: "Proven Results",
      description: "High success rate with excellent placement opportunities"
    },
    {
      icon: "🤝",
      title: "Personal Attention",
      description: "Small batch sizes ensuring individual focus and guidance"
    },
    {
      icon: "🌟",
      title: "Modern Facilities",
      description: "Well-equipped classrooms with latest technology and resources"
    }
  ];

  return (
    <section id="about" className={`py-16 px-4 ${
      theme === 'dark' ? 'bg-gray-800' : 'bg-white'
    }`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            About Philosophia Study Point
          </h2>
          <p className={`text-xl max-w-3xl mx-auto leading-relaxed ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            At Philosophia Study Point, we believe in nurturing minds and shaping futures. 
            With over 5 years of excellence in education, we have helped hundreds of students 
            achieve their academic and career goals through quality education and personalized guidance.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <div>
            <h3 className={`text-3xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>
              Our Mission
            </h3>
            <p className={`text-lg mb-6 leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              To provide accessible, high-quality education that empowers students to excel in their 
              chosen fields and contribute meaningfully to society. We strive to create an environment 
              where learning is engaging, practical, and transformative.
            </p>
            
            <h3 className={`text-3xl font-bold mb-6 ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>
              Our Vision
            </h3>
            <p className={`text-lg mb-6 leading-relaxed ${
              theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
            }`}>
              To be the leading educational institution that bridges the gap between academic learning 
              and industry requirements, producing skilled professionals who are ready to face the 
              challenges of tomorrow.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => openWhatsApp('I want to know more about Philosophia Study Point')}
                className="px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:from-primary-600 hover:to-primary-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Learn More
              </button>
              <button
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className={`px-6 py-3 font-semibold rounded-lg border-2 transition-all duration-300 transform hover:scale-105 ${
                  theme === 'dark'
                    ? 'border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400'
                }`}
              >
                Contact Us
              </button>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className={`p-8 rounded-2xl ${
            theme === 'dark' 
              ? 'bg-gradient-to-br from-gray-700 to-gray-600' 
              : 'bg-gradient-to-br from-primary-50 to-secondary-50'
          }`}>
            <h3 className={`text-2xl font-bold mb-8 text-center ${
              theme === 'dark' ? 'text-white' : 'text-gray-800'
            }`}>
              Our Achievements
            </h3>
            <div className="grid grid-cols-2 gap-6">
              {[
                { number: '500+', label: 'Happy Students', icon: '👨‍🎓' },
                { number: '15+', label: 'Courses Offered', icon: '📚' },
                { number: '5+', label: 'Years Experience', icon: '🏆' },
                { number: '95%', label: 'Success Rate', icon: '⭐' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className={`text-2xl font-bold ${
                    theme === 'dark' ? 'text-primary-400' : 'text-primary-600'
                  }`}>
                    {stat.number}
                  </div>
                  <div className={`text-sm ${
                    theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`p-6 rounded-xl text-center transform hover:scale-105 transition-all duration-300 ${
                theme === 'dark' 
                  ? 'bg-gray-700 hover:bg-gray-600' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className={`text-xl font-bold mb-3 ${
                theme === 'dark' ? 'text-white' : 'text-gray-800'
              }`}>
                {feature.title}
              </h4>
              <p className={`${
                theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
              }`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;