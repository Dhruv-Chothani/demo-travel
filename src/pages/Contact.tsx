import { useState } from "react";
import { MapPin, Mail, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Contact = () => {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    toast.success("Message sent! We'll get back to you soon.");
  };

  return (
    <div className="pt-20 min-h-screen">
      <div className="section-padding">
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-3">Get in Touch</h1>
            <p className="text-muted-foreground">Have a question or ready to plan your trip? We'd love to hear from you.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-8">
              <div className="space-y-6">
                {[
                  { icon: MapPin, label: "Visit Us", value: "123 Travel St, Adventure City, AC 12345" },
                  { icon: Mail, label: "Email Us", value: "hello@wandergo.com" },
                  { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
                ].map((c) => (
                  <div key={c.label} className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border">
                    <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                      <c.icon size={18} className="text-primary-foreground" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{c.label}</p>
                      <p className="text-sm text-muted-foreground">{c.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl overflow-hidden border border-border h-64">
                <iframe
                  title="WanderGo Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.30596698663!2d-74.25986548248684!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1640000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-card border border-border shadow-lg space-y-5">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input placeholder="Your name" required />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" placeholder="you@example.com" required />
              </div>
              <div className="space-y-2">
                <Label>Subject</Label>
                <Input placeholder="How can we help?" required />
              </div>
              <div className="space-y-2">
                <Label>Message</Label>
                <Textarea placeholder="Tell us more..." rows={5} required />
              </div>
              <Button type="submit" className="w-full gradient-primary text-primary-foreground rounded-xl gap-2" disabled={sent}>
                <Send size={16} /> {sent ? "Sent!" : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
