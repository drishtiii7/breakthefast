import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Award, Clock, Heart } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: Heart,
      title: 'Authentic Recipes',
      description: 'Traditional family recipes passed down through generations, prepared with genuine love and care.'
    },
    {
      icon: Award,
      title: 'Premium Ingredients',
      description: 'We source the finest spices directly from Indian farms to ensure authentic taste and quality.'
    },
    {
      icon: Clock,
      title: 'Fast Delivery',
      description: 'Fresh, hot meals delivered to your doorstep within 30 minutes of ordering.'
    },
    {
      icon: Users,
      title: 'Expert Chefs',
      description: 'Our experienced chefs bring decades of culinary expertise from different regions of India.'
    }
  ];

  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '50+', label: 'Authentic Dishes' },
    { number: '4.8★', label: 'Average Rating' },
    { number: '3+', label: 'Years Experience' }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
            Our Story
          </Badge>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6">
            About <span className="text-primary">Break The Fast</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Founded with a passion for authentic Indian cuisine, Break The Fast brings you the rich culinary 
            traditions of India. Our journey began with a simple mission: to share the incredible flavors 
            and warmth of Indian hospitality with food lovers everywhere.
          </p>
        </div>

        {/* Story Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-foreground">
              Our Culinary Journey
            </h3>
            <p className="text-muted-foreground">
              What started as a small family kitchen has grown into a beloved destination for authentic Indian food. 
              We believe that great food brings people together, and every dish we prepare carries the essence of 
              Indian culture and tradition.
            </p>
            <p className="text-muted-foreground">
              From the streets of Delhi to the coastal flavors of Kerala, from the royal kitchens of Rajasthan to 
              the spice markets of Mumbai - we bring you a diverse culinary journey through India, one plate at a time.
            </p>
            <div className="bg-gradient-saffron rounded-lg p-6 text-white">
              <h4 className="font-semibold mb-2">Our Promise</h4>
              <p className="text-white/90 text-sm">
                "We promise to deliver not just food, but an authentic Indian experience that connects you 
                with the rich heritage and flavors of our beautiful country."
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="card-hover bg-card border-border">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="card-hover bg-card border-border text-center">
              <CardContent className="p-6">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-card-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Values Section */}
        <div className="mt-16 bg-card rounded-2xl p-8 md:p-12 border border-border">
          <div className="text-center max-w-3xl mx-auto">
            <h3 className="text-2xl font-display font-bold text-card-foreground mb-6">
              Our Values
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Authenticity</h4>
                <p className="text-sm text-muted-foreground">
                  Every recipe is crafted using traditional methods and authentic ingredients
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Quality</h4>
                <p className="text-sm text-muted-foreground">
                  We never compromise on the quality of ingredients or preparation
                </p>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-primary">Community</h4>
                <p className="text-sm text-muted-foreground">
                  Building connections through food and celebrating Indian culture together
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;