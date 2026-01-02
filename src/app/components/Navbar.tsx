import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Team', path: '/team' },
    { label: 'Concept', path: '/concept' },
    { label: 'Energy', path: '/energy' },
    { label: 'Science', path: '/scientific' },
    { label: 'Product', path: '/product-video' },
    { label: 'Journey', path: '/journey-video' },
    { label: 'Report', path: '/project-report' },
    { label: 'References', path: '/acknowledgement' }
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#0B0F14]/80 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl tracking-tight" style={{ fontWeight: 600 }}>
          <span className="text-white">Aureon Alchemy</span>
        </Link>
        
        <div className="hidden lg:flex items-center gap-5">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`transition-colors duration-300 text-sm tracking-wide ${
                location.pathname === item.path
                  ? 'text-[#00E5FF]'
                  : 'text-white/70 hover:text-white'
              }`}
              style={{ fontWeight: 500 }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </motion.nav>
  );
}