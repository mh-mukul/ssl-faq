
import React from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out py-4",
        scrolled ? "bg-white/95 backdrop-blur-sm shadow-subtle" : "bg-transparent"
      )}
    >
      <div className="container px-4 md:px-6 mx-auto">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            {/* Logo */}
            <a href="/" className="flex items-center space-x-2">
              <img 
                src="/lovable-uploads/edaafb26-5250-4893-b2c1-110244641bc1.png" 
                alt="SSL Wireless Logo" 
                className="h-10" 
              />
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-ssl-dark/80 hover:text-ssl-blue transition-colors text-sm font-medium">
              Products
            </a>
            <a href="#" className="text-ssl-dark/80 hover:text-ssl-blue transition-colors text-sm font-medium">
              Solutions
            </a>
            <a href="#" className="text-ssl-blue transition-colors text-sm font-medium">
              FAQ
            </a>
            <a href="#" className="text-ssl-dark/80 hover:text-ssl-blue transition-colors text-sm font-medium">
              Support
            </a>
            <a href="#" className="text-ssl-dark/80 hover:text-ssl-blue transition-colors text-sm font-medium">
              Contact
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button variant="ghost" size="sm" className="text-ssl-dark/80 hover:text-ssl-blue">
              Log In
            </Button>
            <Button className="bg-ssl-blue hover:bg-ssl-blue/90 text-white rounded-full">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 rounded-md text-ssl-dark/80 hover:text-ssl-blue"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden pt-4 pb-6 px-4 bg-white animate-fade-in border-t">
          <nav className="flex flex-col space-y-4">
            <a href="#" className="py-2 text-ssl-dark/80 hover:text-ssl-blue transition-colors">
              Products
            </a>
            <a href="#" className="py-2 text-ssl-dark/80 hover:text-ssl-blue transition-colors">
              Solutions
            </a>
            <a href="#" className="py-2 text-ssl-blue font-medium transition-colors">
              FAQ
            </a>
            <a href="#" className="py-2 text-ssl-dark/80 hover:text-ssl-blue transition-colors">
              Support
            </a>
            <a href="#" className="py-2 text-ssl-dark/80 hover:text-ssl-blue transition-colors">
              Contact
            </a>
            <div className="pt-2 flex flex-col space-y-3">
              <Button variant="outline" className="w-full justify-start">
                Log In
              </Button>
              <Button className="w-full bg-ssl-blue hover:bg-ssl-blue/90 text-white">
                Get Started
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
