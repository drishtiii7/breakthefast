import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ArrowRight, Star, Clock, Users, Award } from 'lucide-react';
import heroImage1 from '@/assets/hero-indian-food.jpg';
import heroImage2 from '@/assets/masala-dosa.jpg';
import heroImage3 from '@/assets/paneer-butter-masala.jpg';
import heroImage4 from '@/assets/biryani.jpg';

const Hero = () => {
  const scrollToMenu = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroSlides = [
    {
      image: heroImage1,
      title: "Authentic Indian",
      highlight: "Flavors Delivered",
      subtitle: "Fresh to You",
      description: "Experience the rich traditions of Indian cuisine crafted with authentic spices"
    },
    {
      image: heroImage2,
      title: "Crispy South",
      highlight: "Indian Delights", 
      subtitle: "Made Fresh Daily",
      description: "From fluffy dosas to spicy chutneys, taste the authentic South Indian experience"
    },
    {
      image: heroImage3,
      title: "Creamy North",
      highlight: "Indian Curries",
      subtitle: "Rich & Flavorful", 
      description: "Indulge in our signature paneer dishes and aromatic North Indian specialties"
    },
    {
      image: heroImage4,
      title: "Fragrant",
      highlight: "Biryani Bowls",
      subtitle: "Layered Perfection",
      description: "Experience the royal taste of perfectly spiced biryani with tender meat and basmati rice"
    }
  ];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Mesh Background */}
      <div className="absolute inset-0 mesh-bg opacity-20"></div>
      
      <Carousel className="relative h-screen" opts={{ loop: true, align: "start" }}>
        <CarouselContent className="h-full">
          {heroSlides.map((slide, index) => (
            <CarouselItem key={index} className="relative h-full">
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  loading={index === 0 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/70"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex items-center justify-center px-4">
                <div className="text-center text-white max-w-4xl mx-auto">
                  <div className="animate-fade-in">
                    {/* Badge */}
                    <div className="glass inline-flex items-center space-x-2 rounded-full px-6 py-3 mb-8">
                      <Star className="w-5 h-5 text-primary fill-current" />
                      <span className="text-sm font-medium">Authentic Indian Cuisine</span>
                      <Star className="w-5 h-5 text-primary fill-current" />
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight animate-slide-up">
                      <span className="block">{slide.title}</span>
                      <span className="block text-transparent bg-clip-text animate-pulse-glow" style={{background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text'}}>
                        {slide.highlight}
                      </span>
                      <span className="block">{slide.subtitle}</span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto text-white/90 font-light animate-slide-in-right">
                      {slide.description}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16 animate-fade-in">
                      <Button
                        onClick={scrollToMenu}
                        className="btn-primary-modern group text-lg"
                      >
                        Order Now
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                      <Button
                        className="btn-ghost-modern text-lg"
                        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                      >
                        Explore Menu
                      </Button>
                    </div>

                    {/* Enhanced Stats */}
                    <div className="flex flex-wrap justify-center gap-12 animate-slide-up">
                      <div className="glass-card px-6 py-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <Users className="w-6 h-6 text-primary mr-2" />
                          <div className="text-3xl font-bold text-white">1000+</div>
                        </div>
                        <div className="text-sm text-white/80">Happy Customers</div>
                      </div>
                      <div className="glass-card px-6 py-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <Award className="w-6 h-6 text-primary mr-2" />
                          <div className="text-3xl font-bold text-white">4.9★</div>
                        </div>
                        <div className="text-sm text-white/80">Average Rating</div>
                      </div>
                      <div className="glass-card px-6 py-4 text-center">
                        <div className="flex items-center justify-center mb-2">
                          <Clock className="w-6 h-6 text-primary mr-2" />
                          <div className="text-3xl font-bold text-white">25min</div>
                        </div>
                        <div className="text-sm text-white/80">Delivery Time</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        <CarouselPrevious className="absolute left-8 top-1/2 -translate-y-1/2 glass border-white/20 text-white hover:bg-white/20" />
        <CarouselNext className="absolute right-8 top-1/2 -translate-y-1/2 glass border-white/20 text-white hover:bg-white/20" />
      </Carousel>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full float-1 hidden lg:block"></div>
      <div className="absolute bottom-40 right-20 w-16 h-16 bg-accent/20 rounded-full float-2 hidden lg:block"></div>
      <div className="absolute top-1/3 right-10 w-12 h-12 bg-secondary/20 rounded-full float-3 hidden lg:block"></div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-gentle z-10">
        <div className="glass w-6 h-10 rounded-full flex justify-center border-white/30">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;