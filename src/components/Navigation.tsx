import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';
import { useTheme } from 'next-themes';

interface NavigationProps {
  onLoginClick: () => void;
  onRegisterClick: () => void;
}

const Navigation = ({ onLoginClick, onRegisterClick }: NavigationProps) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, setTheme } = useTheme();

  const navItems = [
    { id: 'home', name: 'Home' },
    { id: 'menu', name: 'Menu' },
    { id: 'about', name: 'About Us' },
    { id: 'contact', name: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      // Update active section based on scroll position
      const sections = navItems.map(item => item.id);
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top >= 0 && rect.top <= window.innerHeight / 3;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <nav className={`nav-modern ${
      scrolled ? 'bg-background/95 shadow-xl' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 animate-fade-in">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-primary animate-pulse-glow" />
              <span className="text-2xl font-bold text-transparent bg-clip-text" style={{background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text'}}>
                Break The Fast
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block animate-slide-in-right">
            <div className="flex items-center space-x-1">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-link-modern ${
                    activeSection === item.id ? 'active' : ''
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Auth & Theme Buttons */}
          <div className="hidden md:flex items-center space-x-3 animate-fade-in">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="h-10 w-10 rounded-full hover:bg-primary/10 transition-all duration-300"
            >
              {theme === 'dark' ? (
                <Sun className="h-5 w-5 text-primary" />
              ) : (
                <Moon className="h-5 w-5 text-primary" />
              )}
            </Button>
            <Button
              variant="ghost"
              onClick={onLoginClick}
              className="btn-ghost-modern"
            >
              Login
            </Button>
            <Button
              onClick={onRegisterClick}
              className="btn-primary-modern"
            >
              Register
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="h-10 w-10 rounded-full"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-primary" />
              ) : (
                <Moon className="h-4 w-4 text-primary" />
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="h-10 w-10 rounded-full"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-slide-up">
            <div className="px-4 pt-4 pb-6 space-y-3 glass-card mt-4">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`block px-4 py-3 rounded-xl text-base font-medium w-full text-left transition-all duration-300 ${
                    activeSection === item.id
                      ? 'text-primary bg-primary/10 transform translate-x-2'
                      : 'text-foreground hover:text-primary hover:bg-muted hover:transform hover:translate-x-2'
                  }`}
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  {item.name}
                </button>
              ))}
              <div className="flex space-x-3 px-4 pt-4">
                <Button
                  variant="ghost"
                  onClick={() => {
                    onLoginClick();
                    setIsMenuOpen(false);
                  }}
                  className="flex-1 btn-ghost-modern"
                >
                  Login
                </Button>
                <Button
                  onClick={() => {
                    onRegisterClick();
                    setIsMenuOpen(false);
                  }}
                  className="flex-1 btn-primary-modern"
                >
                  Register
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navigation;