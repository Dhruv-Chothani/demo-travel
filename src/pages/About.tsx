import { Globe, Heart, Eye } from "lucide-react";

const team = [
  { name: "Alex Rivera", role: "Founder & CEO", initials: "AR" },
  { name: "Priya Sharma", role: "Head of Operations", initials: "PS" },
  { name: "Lucas Chen", role: "Lead Designer", initials: "LC" },
  { name: "Emma Williams", role: "Travel Curator", initials: "EW" },
];

const About = () => (
  <div className="pt-20 min-h-screen">
    <div className="section-padding">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">About WanderGo</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're a passionate team of travelers dedicated to making the world more accessible, one unforgettable journey at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-2xl bg-card border border-border hover-lift">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
              <Heart size={22} className="text-primary-foreground" />
            </div>
            <h3 className="text-xl font-display font-bold mb-3">Our Mission</h3>
            <p className="text-foreground/70 leading-relaxed">
              To inspire and empower people to explore the world by providing seamless, personalized travel experiences that create lasting memories.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-card border border-border hover-lift">
            <div className="w-12 h-12 rounded-xl gradient-sunset flex items-center justify-center mb-4">
              <Eye size={22} className="text-accent-foreground" />
            </div>
            <h3 className="text-xl font-display font-bold mb-3">Our Vision</h3>
            <p className="text-foreground/70 leading-relaxed">
              A world where travel is effortless, sustainable, and enriching — connecting cultures and creating global citizens.
            </p>
          </div>
        </div>

        <div className="text-center mb-10">
          <div className="w-14 h-14 rounded-2xl gradient-ocean flex items-center justify-center mx-auto mb-4">
            <Globe size={24} className="text-primary-foreground" />
          </div>
          <h2 className="text-3xl font-display font-bold mb-3">Our Story</h2>
          <p className="text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Founded in 2020, WanderGo started with a simple idea: travel should be as exciting to plan as it is to experience. What began as a small blog has grown into a platform serving thousands of adventurers worldwide.
          </p>
        </div>

        <h2 className="text-3xl font-display font-bold text-center mb-10 mt-16">Meet the Team</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {team.map((t) => (
            <div key={t.name} className="text-center p-6 rounded-2xl bg-card border border-border hover-lift">
              <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-primary-foreground">{t.initials}</span>
              </div>
              <h3 className="font-semibold text-sm">{t.name}</h3>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default About;
