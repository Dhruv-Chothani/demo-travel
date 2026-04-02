import { Link } from "react-router-dom";
import { Heart, Star, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Destination } from "@/data/destinations";

interface Props {
  destination: Destination;
  wishlisted: boolean;
  onToggleWishlist: (id: string) => void;
}

const DestinationCard = ({ destination, wishlisted, onToggleWishlist }: Props) => (
  <div className="group rounded-2xl overflow-hidden bg-card shadow-md hover-lift border border-border">
    <div className="relative overflow-hidden aspect-[4/3]">
      <img
        src={destination.image}
        alt={destination.name}
        loading="lazy"
        width={800}
        height={600}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <button
        onClick={(e) => { e.preventDefault(); onToggleWishlist(destination.id); }}
        className="absolute top-3 right-3 w-9 h-9 rounded-full glass flex items-center justify-center transition-colors"
      >
        <Heart size={16} className={wishlisted ? "fill-accent text-accent" : "text-foreground/70"} />
      </button>
      <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full glass text-xs font-medium">
        {destination.duration}
      </div>
    </div>
    <div className="p-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-display text-lg font-semibold text-card-foreground">{destination.name}</h3>
        <div className="flex items-center gap-1 text-accent">
          <Star size={14} className="fill-accent" />
          <span className="text-sm font-medium">{destination.rating}</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
        <MapPin size={12} /> {destination.country}
      </p>
      <div className="flex items-center justify-between">
        <p className="text-xl font-bold text-primary">${destination.price}<span className="text-sm font-normal text-muted-foreground">/person</span></p>
        <Link to={`/package/${destination.id}`}>
          <Button size="sm" className="gradient-primary text-primary-foreground rounded-full text-xs">
            View Details
          </Button>
        </Link>
      </div>
    </div>
  </div>
);

export default DestinationCard;
