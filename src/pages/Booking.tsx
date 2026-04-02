import { useState } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { destinations } from "@/data/destinations";

const Booking = () => {
  const { id } = useParams();
  const dest = destinations.find((d) => d.id === id);
  const [submitted, setSubmitted] = useState(false);

  if (!dest) return <Navigate to="/destinations" />;

  if (submitted) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center p-10 rounded-2xl bg-card border border-border shadow-lg max-w-md mx-4 animate-fade-up">
          <CheckCircle size={64} className="text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-display font-bold mb-2">Booking Confirmed!</h2>
          <p className="text-muted-foreground mb-6">Your trip to {dest.name} has been booked. Check your email for details.</p>
          <Link to="/">
            <Button className="gradient-primary text-primary-foreground rounded-xl">Back to Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen">
      <div className="container mx-auto section-padding max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">Book Your Trip</h1>
        <p className="text-muted-foreground mb-8">{dest.name}, {dest.country} — {dest.duration}</p>

        <div className="p-4 rounded-2xl bg-secondary/50 border border-border mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={dest.image} alt={dest.name} className="w-16 h-16 rounded-xl object-cover" loading="lazy" width={64} height={64} />
            <div>
              <p className="font-semibold">{dest.name}</p>
              <p className="text-sm text-muted-foreground">{dest.duration}</p>
            </div>
          </div>
          <p className="text-xl font-bold text-primary">${dest.price}</p>
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input type="email" placeholder="you@example.com" required />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input type="tel" placeholder="+1 (555) 000-0000" required />
            </div>
            <div className="space-y-2">
              <Label>Number of Travelers</Label>
              <Input type="number" min={1} defaultValue={2} required />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Preferred Date</Label>
            <Input type="date" required />
          </div>
          <Button type="submit" className="w-full gradient-primary text-primary-foreground rounded-xl text-base py-6 mt-4">
            Confirm Booking
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
