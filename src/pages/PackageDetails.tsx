import { useParams, Link, Navigate } from "react-router-dom";
import { Star, MapPin, Clock, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { destinations } from "@/data/destinations";

const PackageDetails = () => {
  const { id } = useParams();
  const dest = destinations.find((d) => d.id === id);

  if (!dest) return <Navigate to="/destinations" />;

  return (
    <div className="pt-16 min-h-screen">
      {/* Banner */}
      <div className="relative h-[50vh] md:h-[60vh]">
        <img src={dest.image} alt={dest.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-8 left-0 right-0 container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-2">{dest.name}</h1>
          <div className="flex flex-wrap items-center gap-4 text-primary-foreground/80 text-sm">
            <span className="flex items-center gap-1"><MapPin size={14} /> {dest.country}</span>
            <span className="flex items-center gap-1"><Clock size={14} /> {dest.duration}</span>
            <span className="flex items-center gap-1"><Star size={14} className="fill-accent text-accent" /> {dest.rating}</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto section-padding">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-display font-bold mb-4">About This Trip</h2>
              <p className="text-foreground/80 leading-relaxed">{dest.description}</p>
            </div>

            {/* Itinerary */}
            <div>
              <h2 className="text-2xl font-display font-bold mb-6">Itinerary</h2>
              <div className="space-y-4">
                {dest.itinerary.map((item) => (
                  <div key={item.day} className="flex gap-4 p-4 rounded-2xl bg-card border border-border hover-lift">
                    <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-primary-foreground">D{item.day}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reviews */}
            <div>
              <h2 className="text-2xl font-display font-bold mb-6">Reviews</h2>
              <div className="space-y-4">
                {dest.reviews.map((r, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-card border border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold">{r.name}</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: r.rating }).map((_, j) => (
                          <Star key={j} size={12} className="fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-foreground/70">{r.text}</p>
                    <p className="text-xs text-muted-foreground mt-2">{r.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="sticky top-20 p-6 rounded-2xl bg-card border border-border shadow-lg space-y-6">
              <div>
                <p className="text-sm text-muted-foreground">Starting from</p>
                <p className="text-4xl font-bold text-primary">${dest.price}<span className="text-base font-normal text-muted-foreground">/person</span></p>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2 text-foreground/70">
                  <CalendarDays size={16} /> {dest.duration}
                </div>
                <div className="flex items-center gap-2 text-foreground/70">
                  <MapPin size={16} /> {dest.country}
                </div>
              </div>
              <Link to={`/booking/${dest.id}`} className="block">
                <Button className="w-full gradient-primary text-primary-foreground rounded-xl text-base py-6">
                  Book Now
                </Button>
              </Link>
              <p className="text-xs text-center text-muted-foreground">Free cancellation up to 7 days before</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PackageDetails;
