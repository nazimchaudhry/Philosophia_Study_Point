import React from 'react';
import { openWhatsApp } from '../utils/whatsapp';

const Courses = ({ theme }) => {
  const courses = [
    {
      id: 1,
      title: "BCA",
      fullName: "Bachelor of Computer Applications",
      duration: "3 Years",
      description: "Comprehensive computer science program covering programming, databases, and software development.",
      features: ["Programming Languages", "Database Management", "Web Development", "Software Engineering"],
      icon: "💻",
      color: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "BBA",
      fullName: "Bachelor of Business Administration",
      duration: "3 Years",
      description: "Business management program focusing on leadership, marketing, and organizational skills.",
      features: ["Business Management", "Marketing", "Finance", "Human Resources"],
      icon: "📊",
      color: "from-green-500 to-emerald-500"
    },
    {
      id: 3,
      title: "BSc",
      fullName: "Bachelor of Science",
      duration: "3 Years",
      description: "Science degree program with specializations in various scientific disciplines.",
      features: ["Research Methods", "Laboratory Skills", "Scientific Analysis", "Theory & Practice"],
      icon: "🔬",
      color: "from-purple-500 to-pink-500"
    },
    {
      id: 4,
      title: "LLB",
      fullName: "Bachelor of Laws",
      duration: "3 Years",
      description: "Legal education program covering constitutional law, criminal law, and civil procedures.",
      features: ["Constitutional Law", "Criminal Law", "Civil Procedures", "Legal Research"],
      icon: "⚖️",
      color: "from-orange-500 to-red-500"
    },
    {
      id: 5,
      title: "ITI",
      fullName: "Industrial Training Institute",
      duration: "1-2 Years",
      description: "Technical training programs for various trades and industrial skills.",
      features: ["Practical Training", "Industry Skills", "Certification", "Job Placement"],
      icon: "🔧",
      color: "from-indigo-500 to-blue-500"
    },
    {
      id: 6,
      title: "10th & 12th",
      fullName: "Board Examination Preparation",
      duration: "1-2 Years",
      description: "Comprehensive preparation for CBSE, ICSE, and State Board examinations.",
      features: ["Subject Mastery", "Exam Strategies", "Mock Tests", "Doubt Clearing"],
      icon: "📝",
      color: "from-teal-500 to-green-500"
    }
  ];

  const handleWhatsAppClick = (courseName) => {
    const message = `Hello! I want to know more about ${courseName} course at Philosophia Study Point.`;
    openWhatsApp(message);
  };

  return (
    <section id="courses" className={`py-16 px-4 ${
      theme === 'dark' 
        ? 'bg-gradient-to-br from-gray-900 to-gray-800' 
        : 'bg-gradient-to-br from-gray-50 to-blue-50'
    }`}>
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className={`text-4xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Available Courses
          </h2>
          <p className={`text-xl max-w-2xl mx-auto ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Choose from our wide range of courses designed to help you achieve your academic and career goals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className={`rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-300 ${
                theme === 'dark' ? 'bg-gray-800' : 'bg-white'
              }`}
            >
              {/* Course Header */}
              <div className={`bg-gradient-to-r ${course.color} p-6 text-white text-center`}>
                <div className="text-5xl mb-3">{course.icon}</div>
                <h3 className="text-2xl font-bold mb-1">{course.title}</h3>
                <p className="text-lg opacity-90">{course.fullName}</p>
                <div className="mt-3 inline-block bg-white/20 px-3 py-1 rounded-full text-sm">
                  Duration: {course.duration}
                </div>
              </div>

              {/* Course Content */}
              <div className="p-6">
                <p className={`mb-6 leading-relaxed ${
                  theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {course.description}
                </p>

                {/* Features */}
                <div className="mb-6">
                  <h4 className={`font-semibold mb-3 ${
                    theme === 'dark' ? 'text-white' : 'text-gray-800'
                  }`}>
                    Key Features:
                  </h4>
                  <ul className="space-y-2">
                    {course.features.map((feature, index) => (
                      <li key={index} className={`flex items-center ${
                        theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact Button */}
                <button
                  onClick={() => handleWhatsAppClick(course.fullName)}
                  className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                    theme === 'dark'
                      ? 'bg-primary-600 hover:bg-primary-700 text-white'
                      : 'bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white'
                  }`}
                >
                  Contact for Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className={`mt-16 text-center p-8 rounded-2xl ${
          theme === 'dark' 
            ? 'bg-gradient-to-r from-gray-800 to-gray-700' 
            : 'bg-gradient-to-r from-primary-50 to-secondary-50'
        }`}>
          <h3 className={`text-2xl font-bold mb-4 ${
            theme === 'dark' ? 'text-white' : 'text-gray-800'
          }`}>
            Can't Find Your Course?
          </h3>
          <p className={`mb-6 ${
            theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
          }`}>
            We offer many more courses and can customize programs according to your needs.
          </p>
          <button
            onClick={() => handleWhatsAppClick('custom course inquiry')}
            className="px-8 py-3 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white font-semibold rounded-full hover:from-secondary-600 hover:to-secondary-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Contact Us for More Courses
          </button>
        </div>
      </div>
    </section>
  );
};

export default Courses;