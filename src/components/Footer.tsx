import { Link } from "react-router-dom";
import { MapPin, Phone, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="font-heading text-2xl font-bold italic text-primary">JUST</span>
              <span className="font-heading text-2xl font-bold text-foreground tracking-wider">CURLZ</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premier unisex salon and spa dedicated to providing excellence in hair, skin, and beauty services. Your transformation begins here.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold tracking-widest text-foreground mb-4">QUICK LINKS</h4>
            <div className="space-y-2">
              {["Hair Care", "Skin Treatments", "Bridal Packages", "Academy & Training", "Gallery"].map((link) => (
                <Link key={link} to="/services" className="block text-sm text-muted-foreground hover:text-primary transition-colors">
                  {link}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-bold tracking-widest text-foreground mb-4">CONTACT US</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">123 Luxury Lane, Elegant Square, City Center, Zip: 500001</p>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <p className="text-sm text-muted-foreground">8179788921, 8247579473</p>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <p className="text-sm text-muted-foreground">Mon - Sun: 9:00 AM - 9:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">© 2024 Just Curlz Salon & Spa. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
