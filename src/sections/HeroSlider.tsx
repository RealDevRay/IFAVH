import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    image: '/images/Hub.webp',
    fallback: 'linear-gradient(135deg, #023047 0%, #0a4a6a 50%, #1d3a4a 100%)',
    title: 'Your Innovation Hub',
    subtitle: 'A world-class ecosystem for startups, entrepreneurs, and visionary businesses',
    cta: 'Explore Services',
    link: '/services',
  },
  {
    id: 2,
    image: '/images/Brainstorming.webp',
    fallback: 'linear-gradient(135deg, #1d3a4a 0%, #023047 50%, #0a4a6a 100%)',
    title: 'Collaborate & Create',
    subtitle: 'Work alongside brilliant minds in our state-of-the-art collaborative spaces',
    cta: 'Join Community',
    link: '/contact',
  },
  {
    id: 3,
    image: '/images/Launch.webp',
    fallback: 'linear-gradient(135deg, #0a4a6a 0%, #1d3a4a 50%, #023047 100%)',
    title: 'Launch Your Vision',
    subtitle: 'From idea to IPO - we provide the resources to make it happen',
    cta: 'Get Started',
    link: '/tools',
  },
  {
    id: 4,
    image: '/images/Investors.webp',
    fallback: 'linear-gradient(135deg, #023047 0%, #1d3a4a 50%, #0a4a6a 100%)',
    title: 'Connect with Investors',
    subtitle: 'Access our network of venture capital, angel investors, and funding partners',
    cta: 'Meet Investors',
    link: '/events',
  },
  {
    id: 5,
    image: '/images/Community.webp',
    fallback: 'linear-gradient(135deg, #1d3a4a 0%, #0a4a6a 50%, #023047 100%)',
    title: 'Global Community',
    subtitle: 'Join entrepreneurs from 25+ countries building the future together',
    cta: 'Learn More',
    link: '/about',
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
          style={{
            background: slides[currentSlide].fallback,
          }}
        >
          {/* Background Image */}
          <img
            src={slides[currentSlide].image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy-dark/80" />
        </motion.div>
      </AnimatePresence>

      {/* Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-teal/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-6 text-white/90">
              Welcome to IFAVH
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight mb-6">
              {slides[currentSlide].title}
            </h1>
            
            <p className="text-lg sm:text-xl text-white/80 leading-relaxed mb-8 max-w-xl">
              {slides[currentSlide].subtitle}
            </p>
            
            <Button
              size="lg"
              className="!bg-orange hover:!bg-orange-dark !text-white px-8 py-6 text-lg font-medium group"
              asChild
            >
              <Link to={slides[currentSlide].link}>
                {slides[currentSlide].cta}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Dots Navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? 'bg-orange w-8'
                : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-8 right-8 z-20 text-white/60 text-sm">
        {currentSlide + 1} / {slides.length}
      </div>
    </section>
  );
}
