import { Link } from "react-router-dom";
import { MapPin, Mail, Phone } from "lucide-react";

const Footer = () => (
  <footer className="gradient-ocean text-primary-foreground">
    <div className="container mx-auto section-padding">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-display font-bold mb-4">WanderGo</h3>
          <p className="text-primary-foreground/70 text-sm">Crafting unforgettable travel experiences since 2020. Your adventure starts here.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <Link to="/" className="hover:text-primary-foreground transition-colors">Home</Link>
            <Link to="/destinations" className="hover:text-primary-foreground transition-colors">Destinations</Link>
            <Link to="/about" className="hover:text-primary-foreground transition-colors">About Us</Link>
            <Link to="/contact" className="hover:text-primary-foreground transition-colors">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Top Destinations</h4>
          <div className="flex flex-col gap-2 text-sm text-primary-foreground/70">
            <span>Santorini, Greece</span>
            <span>Bali, Indonesia</span>
            <span>Maldives</span>
            <span>Paris, France</span>
          </div>
        </div>
        <div>
          <h4 className="font-semibold mb-4">Contact</h4>
          <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
            <span className="flex items-center gap-2"><MapPin size={14} /> 123 Travel St, Adventure City</span>
            <span className="flex items-center gap-2"><Mail size={14} /> hello@wandergo.com</span>
            <span className="flex items-center gap-2"><Phone size={14} /> +1 (555) 123-4567</span>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-10 pt-6 text-center text-sm text-primary-foreground/50">
        © 2026 WanderGo. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
