import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks: { name: string; href: string; external?: boolean }[] = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'AI Tools', href: '/tools' },
  { name: 'Services', href: '/services' },
  { name: 'Events', href: '/events' },
  { name: 'FAQ', href: '/faq' },
  { name: 'Contact Us', href: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const handleShare = async () => {
    const url = window.location.href;
    const title = 'IFAVH - Incubator, Furnace, Accelerator, Venture & Hub';
    
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
      } catch (err) {
        // User cancelled or error
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(url);
      // Show tooltip or toast (could add toast here)
      alert('Link copied to clipboard!');
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <span className={`text-2xl font-heading font-bold transition-colors ${
                isScrolled || location.pathname !== '/' ? 'text-navy' : 'text-white'
              }`}>
                IFAVH
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                link.external ? (
                  <a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-sm font-medium transition-colors hover:text-orange relative group ${
                      isScrolled || location.pathname !== '/' ? 'text-gray-700' : 'text-white/90'
                    }`}
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange transition-all duration-300 group-hover:w-full" />
                  </a>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    className={`text-sm font-medium transition-colors hover:text-orange relative group ${
                      isScrolled || location.pathname !== '/' ? 'text-gray-700' : 'text-white/90'
                    } ${location.pathname === link.href ? 'text-orange' : ''}`}
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange transition-all duration-300 group-hover:w-full" />
                  </Link>
                )
              ))}
            </div>

            {/* Login & Share Button */}
            <div className="hidden lg:flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                className={`${
                  isScrolled || location.pathname !== '/' 
                    ? 'text-navy hover:bg-navy/10' 
                    : 'text-white hover:bg-white/10'
                }`}
                title="Share this site"
              >
                <Share2 className="w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className={`${
                  isScrolled || location.pathname !== '/' 
                    ? '!border-navy !text-navy hover:!bg-navy hover:!text-white' 
                    : '!border-white !text-white hover:!bg-white hover:!text-navy'
                }`}
                asChild
              >
                <Link to="/login">Login</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled || location.pathname !== '/' ? 'text-navy' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/50" onClick={() => setIsMobileMenuOpen(false)} />
            <motion.div
              className="absolute right-0 top-0 h-full w-[280px] bg-white shadow-xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
            >
              <div className="p-6 pt-20">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    link.external ? (
                      <a
                        key={link.name}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-medium text-gray-700 hover:text-orange transition-colors py-2"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        key={link.name}
                        to={link.href}
                        className={`text-lg font-medium transition-colors py-2 ${
                          location.pathname === link.href 
                            ? 'text-orange' 
                            : 'text-gray-700 hover:text-orange'
                        }`}
                      >
                        {link.name}
                      </Link>
                    )
                  ))}
                  <Button 
                    variant="outline" 
                    className="mt-4 border-navy text-navy hover:bg-navy hover:text-white flex items-center gap-2"
                    onClick={handleShare}
                  >
                    <Share2 className="w-4 h-4" />
                    Share Site
                  </Button>
                  <Button className="bg-navy hover:bg-navy-dark text-white" asChild>
                    <Link to="/login">Login</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
