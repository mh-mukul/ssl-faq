
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import SearchBar from './SearchBar';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute -top-[5%] -right-[5%] w-[40%] h-[40%] rounded-full bg-ssl-blue/5 blur-3xl" />
        <div className="absolute top-[20%] -left-[5%] w-[30%] h-[30%] rounded-full bg-ssl-red/5 blur-3xl" />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <span className="inline-block py-1 px-3 bg-ssl-blue/10 text-ssl-blue text-xs font-medium rounded-full mb-6 animate-fade-in">
            Frequently Asked Questions
          </span>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold gradient-text mb-6 tracking-tight leading-tight">
            Find answers quickly
          </h1>
          
          <p className="text-ssl-gray text-lg md:text-xl mb-10 max-w-2xl">
            This platform helps the operation team efficiently answer customer queries by providing structured FAQ management.
          </p>
          
          <div className="w-full max-w-2xl">
            <SearchBar className="mb-6" />
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-12">
            <Button className="btn-primary group">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button variant="outline" className="btn-secondary">
              Contact Support
            </Button>
          </div>
          
          <div className="flex items-center justify-center gap-8 pt-8 text-sm text-ssl-gray">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-ssl-blue mb-2">500+</span>
              <span>Questions Answered</span>
            </div>
            <div className="h-10 w-px bg-ssl-blue/10"></div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-ssl-blue mb-2">98%</span>
              <span>Resolution Rate</span>
            </div>
            <div className="h-10 w-px bg-ssl-blue/10"></div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-ssl-blue mb-2">24/7</span>
              <span>Support Available</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
