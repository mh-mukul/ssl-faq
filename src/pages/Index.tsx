
import React, { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FaqSection from '@/components/FaqSection';
import Footer from '@/components/Footer';

const Index = () => {
  useEffect(() => {
    // Add page transition effect
    const sections = document.querySelectorAll('section');
    sections.forEach((section) => {
      section.classList.add('page-transition-in');
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-hidden">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
