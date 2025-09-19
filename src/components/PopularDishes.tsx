import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { ShoppingCart, Star, Sparkles, Clock, Flame, Heart } from 'lucide-react';
import masalaDosaImage from '@/assets/masala-dosa.jpg';
import paneerImage from '@/assets/paneer-butter-masala.jpg';
import choleBhatureImage from '@/assets/chole-bhature.jpg';
import biryaniImage from '@/assets/biryani.jpg';

const PopularDishes = () => {
  const dishes = [
    {
      id: 1,
      name: 'Masala Dosa',
      description: 'Crispy golden crepe filled with spiced potatoes, served with coconut chutney and sambar',
      price: '₹120',
      originalPrice: '₹140', 
      image: masalaDosaImage,
      rating: 4.7,
      reviews: 125,
      cookTime: '15 min',
      spiceLevel: 'Mild',
      isVeg: true,
      popular: true,
      discount: 15
    },
    {
      id: 2,
      name: 'Paneer Butter Masala',
      description: 'Rich and creamy tomato-based curry with tender paneer cubes, perfect with naan or rice',
      price: '₹180',
      originalPrice: '₹200',
      image: paneerImage,
      rating: 4.8,
      reviews: 89,
      cookTime: '20 min',
      spiceLevel: 'Medium',
      isVeg: true,
      popular: true,
      discount: 10
    },
    {
      id: 3,
      name: 'Chole Bhature',
      description: 'Spicy chickpea curry served with fluffy, deep-fried bread - a North Indian favorite',
      price: '₹150',
      originalPrice: '₹170',
      image: choleBhatureImage,
      rating: 4.6,
      reviews: 67,
      cookTime: '18 min',
      spiceLevel: 'Spicy',
      isVeg: true,
      popular: false,
      discount: 12
    },
    {
      id: 4,
      name: 'Chicken Biryani',
      description: 'Fragrant basmati rice layered with tender chicken, aromatic spices, and caramelized onions',
      price: '₹220',
      originalPrice: '₹250',
      image: biryaniImage,
      rating: 4.9,
      reviews: 156,
      cookTime: '25 min',
      spiceLevel: 'Medium',
      isVeg: false,
      popular: true,
      discount: 12
    }
  ];

  const getSpiceColor = (level: string) => {
    switch (level) {
      case 'Mild': return 'text-green-500';
      case 'Medium': return 'text-yellow-500';
      case 'Spicy': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  return (
    <section id="menu" className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 mesh-bg opacity-10"></div>
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/5 rounded-full float-1 hidden lg:block"></div>
      <div className="absolute bottom-20 right-10 w-24 h-24 bg-accent/5 rounded-full float-2 hidden lg:block"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 animate-fade-in">
          <div className="glass inline-flex items-center space-x-2 rounded-full px-6 py-3 mb-8">
            <Sparkles className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">Our Specialties</span>
            <Sparkles className="w-5 h-5 text-primary" />
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-8 animate-slide-up">
            <span className="block">Popular</span>
            <span className="block text-transparent bg-clip-text" style={{background: 'var(--gradient-primary)', WebkitBackgroundClip: 'text'}}>
              Dishes
            </span>
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-slide-in-right">
            Discover our most loved authentic Indian dishes, prepared with traditional recipes 
            and the finest spices sourced directly from India
          </p>
        </div>

        {/* Dishes Carousel */}
        <div className="mb-20 animate-fade-in">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {dishes.map((dish, index) => (
                <CarouselItem key={dish.id} className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  <div 
                    className="card-modern card-glow group cursor-pointer h-full"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    {/* Image Container */}
                    <div className="relative overflow-hidden rounded-t-2xl h-48">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                        loading="lazy"
                      />
                      
                      {/* Overlays */}
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                      
                      {/* Badges */}
                      <div className="absolute top-3 left-3 flex flex-col gap-2">
                        {dish.popular && (
                          <div className="glass-card px-3 py-1 text-xs font-semibold text-primary">
                            🔥 Popular
                          </div>
                        )}
                        {dish.discount > 0 && (
                          <div className="bg-accent text-accent-foreground px-2 py-1 rounded-md text-xs font-bold">
                            {dish.discount}% OFF
                          </div>
                        )}
                      </div>
                      
                      {/* Veg Indicator */}
                      {dish.isVeg && (
                        <div className="absolute top-3 right-3 glass-card p-1">
                          <div className="w-4 h-4 border-2 border-green-600 flex items-center justify-center">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          </div>
                        </div>
                      )}
                      
                      {/* Quick Actions */}
                      <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Button size="sm" variant="ghost" className="glass-card p-2 h-auto">
                          <Heart className="w-4 h-4 text-white" />
                        </Button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col justify-between flex-grow">
                      <div>
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                            {dish.name}
                          </h3>
                        </div>

                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                          {dish.description}
                        </p>

                        {/* Meta Information */}
                        <div className="flex items-center gap-4 mb-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                            <span className="font-semibold">{dish.rating}</span>
                            <span className="text-muted-foreground">({dish.reviews})</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <Clock className="w-4 h-4" />
                            <span>{dish.cookTime}</span>
                          </div>
                          <div className={`flex items-center gap-1 ${getSpiceColor(dish.spiceLevel)}`}>
                            <Flame className="w-4 h-4" />
                            <span className="text-xs font-medium">{dish.spiceLevel}</span>
                          </div>
                        </div>

                        {/* Pricing */}
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-2xl font-bold text-primary">{dish.price}</span>
                          {dish.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {dish.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Button */}
                      <Button className="btn-primary-modern w-full group/btn">
                        <ShoppingCart className="w-4 h-4 mr-2 group-hover/btn:scale-110 transition-transform" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="glass border-white/20 hover:bg-white/20 -left-12" />
            <CarouselNext className="glass border-white/20 hover:bg-white/20 -right-12" />
          </Carousel>
        </div>

        {/* Enhanced CTA Section */}
        <div className="relative overflow-hidden rounded-3xl p-12 text-center animate-slide-up" style={{background: 'var(--gradient-primary)'}}>
          <div className="absolute inset-0 opacity-20">
            <div className="w-full h-full" style={{background: 'var(--gradient-mesh)'}}></div>
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <Sparkles className="w-12 h-12 text-white animate-pulse-glow" />
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Craving More Authentic Flavors?
            </h3>
            
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Explore our complete menu featuring over 50 traditional dishes from different regions of India, 
              all prepared with authentic spices and recipes passed down through generations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                className="btn-secondary-modern px-8"
              >
                View Full Menu
              </Button>
              <Button 
                size="lg" 
                variant="ghost"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm px-8"
              >
                Order Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;