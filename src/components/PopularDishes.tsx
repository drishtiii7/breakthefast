import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, Flame } from 'lucide-react';

// Import dish images
import masalaDosaImage from '@/assets/masala-dosa.jpg';
import paneerButterMasalaImage from '@/assets/paneer-butter-masala.jpg';
import choleBhatureImage from '@/assets/chole-bhature.jpg';
import biryaniImage from '@/assets/biryani.jpg';

const PopularDishes = () => {
  const dishes = [
    {
      id: 1,
      name: 'Masala Dosa',
      description: 'Crispy golden crepe filled with spiced potatoes, served with coconut chutney and sambar',
      price: '₹120',
      image: masalaDosaImage,
      rating: 4.7,
      cookTime: '15 min',
      spiceLevel: 'Mild',
      isVeg: true,
      popular: true
    },
    {
      id: 2,
      name: 'Paneer Butter Masala',
      description: 'Rich and creamy tomato-based curry with tender paneer cubes, perfect with naan or rice',
      price: '₹180',
      image: paneerButterMasalaImage,
      rating: 4.8,
      cookTime: '20 min',
      spiceLevel: 'Medium',
      isVeg: true,
      popular: true
    },
    {
      id: 3,
      name: 'Chole Bhature',
      description: 'Spicy chickpea curry served with fluffy, deep-fried bread - a North Indian favorite',
      price: '₹150',
      image: choleBhatureImage,
      rating: 4.6,
      cookTime: '18 min',
      spiceLevel: 'Spicy',
      isVeg: true,
      popular: false
    },
    {
      id: 4,
      name: 'Chicken Biryani',
      description: 'Fragrant basmati rice layered with tender chicken, aromatic spices, and caramelized onions',
      price: '₹220',
      image: biryaniImage,
      rating: 4.9,
      cookTime: '25 min',
      spiceLevel: 'Medium',
      isVeg: false,
      popular: true
    }
  ];

  const getSpiceColor = (level: string) => {
    switch (level) {
      case 'Mild': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Spicy': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="menu" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Our Specialties
          </Badge>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            Popular <span className="text-primary">Dishes</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover our most loved authentic Indian dishes, prepared with traditional recipes 
            and the finest spices sourced directly from India
          </p>
        </div>

        {/* Dishes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {dishes.map((dish) => (
            <Card key={dish.id} className="card-hover group overflow-hidden bg-card border-border">
              <div className="relative overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                {dish.popular && (
                  <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                    Popular
                  </Badge>
                )}
                {dish.isVeg && (
                  <div className="absolute top-3 right-3 w-6 h-6 border-2 border-green-600 bg-white flex items-center justify-center">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  </div>
                )}
              </div>

              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-card-foreground group-hover:text-primary transition-colors">
                    {dish.name}
                  </h3>
                  <span className="text-xl font-bold text-primary">{dish.price}</span>
                </div>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {dish.description}
                </p>

                {/* Dish Meta */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary" className="text-xs">
                    <Star className="w-3 h-3 mr-1 fill-yellow-400 text-yellow-400" />
                    {dish.rating}
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    <Clock className="w-3 h-3 mr-1" />
                    {dish.cookTime}
                  </Badge>
                  <Badge className={`text-xs ${getSpiceColor(dish.spiceLevel)}`}>
                    <Flame className="w-3 h-3 mr-1" />
                    {dish.spiceLevel}
                  </Badge>
                </div>

                <Button className="btn-order w-full">
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-saffron rounded-2xl p-8 text-white">
          <h3 className="text-2xl font-display font-bold mb-4">
            Craving More Authentic Flavors?
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Explore our complete menu featuring over 50 traditional dishes from different regions of India, 
            all prepared with authentic spices and recipes passed down through generations.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 font-semibold px-8"
          >
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;