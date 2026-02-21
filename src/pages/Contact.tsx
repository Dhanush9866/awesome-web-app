import { MapPin, Phone, Mail } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-8">
        <div className="container mx-auto px-4 text-center">
          <span className="text-primary text-xs font-bold tracking-widest">CONNECT WITH US</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            Get In <em className="italic text-primary">Touch</em>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Have questions about our services or want to book a specialized bridal consultation? Our team is here to assist you.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              {[
                { icon: MapPin, title: "Our Studio", lines: ["123 Luxury Lane, Elegant Square,", "City Center, Zip: 500001"] },
                { icon: Phone, title: "Phone", lines: ["8179788921, 8247579473", "Mon - Sun: 9:00 AM - 9:00 PM"] },
                { icon: Mail, title: "Email", lines: ["info@justcurlzsalon.com"] },
              ].map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                    {item.lines.map((line) => (
                      <p key={line} className="text-sm text-muted-foreground">{line}</p>
                    ))}
                  </div>
                </div>
              ))}

              <div className="rounded-lg overflow-hidden h-48 bg-card border border-border flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs bg-secondary text-foreground px-4 py-2 rounded font-bold tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    OPEN IN MAPS
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="font-heading text-xl font-semibold mb-6">Send a Message</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-xs font-bold tracking-wider text-foreground mb-2 block">FULL NAME</label>
                  <input placeholder="John Doe" className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs font-bold tracking-wider text-foreground mb-2 block">EMAIL ADDRESS</label>
                  <input placeholder="john@example.com" className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="text-xs font-bold tracking-wider text-foreground mb-2 block">PHONE NUMBER</label>
                  <input placeholder="+1 (555) 000-0000" className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
                <div>
                  <label className="text-xs font-bold tracking-wider text-foreground mb-2 block">SUBJECT</label>
                  <select className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-muted-foreground focus:outline-none focus:border-primary">
                    <option>General Inquiry</option>
                    <option>Bridal Booking</option>
                    <option>Academy Info</option>
                    <option>Feedback</option>
                  </select>
                </div>
              </div>
              <div className="mb-4">
                <label className="text-xs font-bold tracking-wider text-foreground mb-2 block">YOUR MESSAGE</label>
                <textarea placeholder="How can we help you today?" rows={5} className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary resize-none" />
              </div>
              <button className="w-full bg-primary text-primary-foreground py-3 rounded font-bold text-sm tracking-widest hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                SEND MESSAGE ➤
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
