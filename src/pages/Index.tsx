import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Calendar, Users, Shield, Headphones, DollarSign, Globe, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DestinationCard from "@/components/DestinationCard";
import { destinations, testimonials } from "@/data/destinations";
import heroImg from "@/assets/hero-travel.jpg";

interface Props {
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const features = [
  { icon: Shield, title: "Best Price Guarantee", desc: "Find a lower price? We'll match it and give you 10% off." },
  { icon: Headphones, title: "24/7 Support", desc: "Our travel experts are available around the clock." },
  { icon: DollarSign, title: "No Hidden Fees", desc: "Transparent pricing with no surprise charges." },
  { icon: Globe, title: "500+ Destinations", desc: "Curated experiences across every continent." },
];

const Index = ({ wishlist, onToggleWishlist }: Props) => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => { setVisible(true); }, []);

  const nextTestimonial = () => setTestimonialIdx((i) => (i + 1) % testimonials.length);
  const prevTestimonial = () => setTestimonialIdx((i) => (i - 1 + testimonials.length) % testimonials.length);

  const featured = destinations.slice(0, 4);
  const popular = destinations.slice(4, 8);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img src={heroImg} alt="Tropical beach paradise" width={1920} height={1080} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        <div className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-primary-foreground mb-6 leading-tight">
            Explore the World with <span className="text-gradient">WanderGo</span>
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Discover breathtaking destinations, curated packages, and unforgettable experiences.
          </p>

          {/* Search Bar */}
          <div className="glass rounded-2xl p-4 md:p-6 max-w-3xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="flex items-center gap-2 bg-background/80 rounded-xl px-3 py-2">
                <Search size={16} className="text-muted-foreground" />
                <Input placeholder="Destination" className="border-0 bg-transparent h-8 p-0 focus-visible:ring-0" />
              </div>
              <div className="flex items-center gap-2 bg-background/80 rounded-xl px-3 py-2">
                <Calendar size={16} className="text-muted-foreground" />
                <Input type="date" className="border-0 bg-transparent h-8 p-0 focus-visible:ring-0" />
              </div>
              <div className="flex items-center gap-2 bg-background/80 rounded-xl px-3 py-2">
                <Users size={16} className="text-muted-foreground" />
                <Input type="number" placeholder="Travelers" min={1} defaultValue={2} className="border-0 bg-transparent h-8 p-0 focus-visible:ring-0" />
              </div>
              <Link to="/destinations">
                <Button className="w-full gradient-primary text-primary-foreground rounded-xl h-full min-h-[40px]">
                  Search
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">Featured Destinations</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Hand-picked destinations that will take your breath away.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((d) => (
              <DestinationCard key={d.id} destination={d} wishlisted={wishlist.includes(d.id)} onToggleWishlist={onToggleWishlist} />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Packages */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-3">Popular Packages</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Trending trips that travelers can't stop raving about.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popular.map((d) => (
              <DestinationCard key={d.id} destination={d} wishlisted={wishlist.includes(d.id)} onToggleWishlist={onToggleWishlist} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-12">Why Choose WanderGo</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f) => (
              <div key={f.title} className="text-center p-6 rounded-2xl bg-card border border-border hover-lift">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                  <f.icon size={24} className="text-primary-foreground" />
                </div>
                <h3 className="font-semibold mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-secondary/50">
        <div className="container mx-auto max-w-2xl text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">What Travelers Say</h2>
          <div className="relative">
            <div className="bg-card rounded-2xl p-8 border border-border shadow-lg">
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: testimonials[testimonialIdx].rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-accent text-accent" />
                ))}
              </div>
              <p className="text-lg italic text-foreground/80 mb-6">"{testimonials[testimonialIdx].text}"</p>
              <p className="font-semibold">{testimonials[testimonialIdx].name}</p>
              <p className="text-sm text-muted-foreground">{testimonials[testimonialIdx].location}</p>
            </div>
            <div className="flex justify-center gap-3 mt-6">
              <Button variant="outline" size="icon" className="rounded-full" onClick={prevTestimonial}>
                <ChevronLeft size={16} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full" onClick={nextTestimonial}>
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
