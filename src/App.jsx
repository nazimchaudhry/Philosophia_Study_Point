import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PromoSlider from './components/PromoSlider';
import Courses from './components/Courses';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeToggle from './components/ThemeToggle';

export default function App() {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      theme === 'dark' 
        ? 'bg-gray-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-900'
    }`}>
      <Header theme={theme} />
      <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
      <Hero theme={theme} />
      <PromoSlider theme={theme} />
      <Courses theme={theme} />
      <About theme={theme} />
      <Contact theme={theme} />
      <Footer theme={theme} />
    </div>
  );
}
