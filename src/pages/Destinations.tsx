import { useState, useMemo } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import DestinationCard from "@/components/DestinationCard";
import { destinations } from "@/data/destinations";

interface Props {
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
}

const countries = [...new Set(destinations.map((d) => d.country))];

const Destinations = ({ wishlist, onToggleWishlist }: Props) => {
  const [country, setCountry] = useState("all");
  const [sort, setSort] = useState("rating");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let list = country === "all" ? [...destinations] : destinations.filter((d) => d.country === country);
    if (sort === "price-low") list.sort((a, b) => a.price - b.price);
    else if (sort === "price-high") list.sort((a, b) => b.price - a.price);
    else list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [country, sort]);

  return (
    <div className="pt-20 min-h-screen">
      <div className="section-padding">
        <div className="container mx-auto">
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">All Destinations</h1>
            <p className="text-muted-foreground">Discover your next adventure from our curated collection.</p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <Button variant="outline" className="gap-2" onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={16} /> Filters
            </Button>
            <p className="text-sm text-muted-foreground">{filtered.length} destinations found</p>
          </div>

          {showFilters && (
            <div className="flex flex-wrap gap-4 mb-8 p-4 rounded-2xl bg-card border border-border animate-fade-in">
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className="w-44"><SelectValue placeholder="Country" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  {countries.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-44"><SelectValue placeholder="Sort by" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="rating">Top Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((d) => (
              <DestinationCard key={d.id} destination={d} wishlisted={wishlist.includes(d.id)} onToggleWishlist={onToggleWishlist} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Destinations;
