import { Coffee, MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

const Footer = () => (
  <footer id="contact" className="bg-card border-t border-border py-14">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Coffee className="h-5 w-5 text-primary" />
            <span className="font-display text-lg font-semibold text-foreground">
              Brew <span className="text-primary">&</span> Bean
            </span>
          </div>
          <p className="text-sm text-muted-foreground font-body leading-relaxed">
            Premium artisan coffee, freshly baked pastries, and a warm ambiance in the heart of the city.
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-display text-base font-semibold text-foreground mb-4">Visit Us</h4>
          <div className="space-y-3 text-sm text-muted-foreground font-body">
            <div className="flex items-start gap-2">
              <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
              <span>42, Connaught Place, New Delhi, India - 110001</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <span>hello@brewandbean.in</span>
            </div>
          </div>
        </div>

        {/* Hours */}
        <div>
          <h4 className="font-display text-base font-semibold text-foreground mb-4">Hours</h4>
          <div className="space-y-2 text-sm text-muted-foreground font-body">
            <p>Mon – Fri: 7:00 AM – 10:00 PM</p>
            <p>Sat – Sun: 8:00 AM – 11:00 PM</p>
          </div>
          <div className="flex gap-3 mt-5">
            <a href="#" className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Instagram">
              <Instagram className="h-4 w-4 text-muted-foreground hover:text-primary" />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Facebook">
              <Facebook className="h-4 w-4 text-muted-foreground hover:text-primary" />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-border text-center text-xs text-muted-foreground font-body">
        © 2026 Brew & Bean. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
