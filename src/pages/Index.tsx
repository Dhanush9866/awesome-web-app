import { Link } from "react-router-dom";
import { Scissors, Sparkles, Heart, GraduationCap, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroHome from "@/assets/hero-home.jpg";

const services = [
  {
    icon: Scissors,
    title: "Hair Mastery",
    desc: "Precision haircuts, trending color transformations, and deep conditioning...",
    items: ["Styling & Blowouts", "Global Hair Coloring", "Keratin Treatments"],
  },
  {
    icon: Sparkles,
    title: "Skin Rituals",
    desc: "Rejuvenate your glow with our premium facials, advanced skin therapies,...",
    items: ["Hydra Facials", "Anti-Aging Therapy", "Organic Peels"],
  },
  {
    icon: Heart,
    title: "Bridal Makeup",
    desc: "Specialized bridal packages designed to make your big day perfect with flawless...",
    items: ["HD Makeup", "Airbrush Finish", "Pre-Bridal Care"],
  },
  {
    icon: GraduationCap,
    title: "Beauty Training",
    desc: "Launch your career in the beauty industry with professional training cours...",
    items: ["Styling Courses", "Makeup Artistry", "Salon Management"],
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-screen flex items-center">
        <div className="absolute inset-0">
          <img src={heroHome} alt="Just Curlz Salon Interior" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/60" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-xl">
            <span className="inline-block bg-primary/20 text-primary text-xs font-bold tracking-widest px-4 py-1.5 rounded-full mb-6">
              ✦ PREMIUM UNISEX SALON & SPA
            </span>
            <h1 className="font-heading text-5xl md:text-7xl font-bold leading-tight mb-6">
              Redefine Your{" "}
              <em className="text-primary not-italic font-heading italic">Signature</em> Style
            </h1>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Experience world-class grooming and relaxation at Just Curlz. From contemporary hair styling to rejuvenating spa therapies, we bring out the best in you.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 font-semibold text-sm tracking-wider rounded hover:bg-primary/90 transition-colors"
              >
                Book Your Session <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 border border-foreground text-foreground px-6 py-3 font-semibold text-sm tracking-wider rounded hover:bg-foreground/10 transition-colors"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="text-primary text-xs font-bold tracking-widest">OUR EXPERTISE</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-3">World-Class Grooming Services</h2>
            <div className="w-12 h-0.5 bg-primary mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div key={s.title} className="bg-card rounded-lg p-6 border border-border hover:border-primary/30 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <s.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.items.map((item) => (
                    <li key={item} className="text-sm text-foreground flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold leading-tight mb-4">
                Experience the <em className="text-primary italic">Art of Relaxation</em> & Precision Grooming
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Join over 5,000+ happy clients who trust Just Curlz for their regular grooming needs. Our professional staff ensures you leave feeling like the best version of yourself.
              </p>
              <div className="flex gap-10">
                <div>
                  <span className="font-heading text-3xl font-bold text-primary">10+</span>
                  <p className="text-xs text-muted-foreground tracking-widest mt-1">YEARS EXPERIENCE</p>
                </div>
                <div>
                  <span className="font-heading text-3xl font-bold text-primary">15k+</span>
                  <p className="text-xs text-muted-foreground tracking-widest mt-1">HAPPY CLIENTS</p>
                </div>
              </div>
            </div>
            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="font-heading text-xl font-semibold mb-6">Quick Appointment</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input placeholder="Your Name" className="bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                <input placeholder="Phone Number" className="bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
              </div>
              <select className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-muted-foreground mb-4 focus:outline-none focus:border-primary">
                <option>Select Service</option>
                <option>Hair Styling</option>
                <option>Skin Treatment</option>
                <option>Bridal Makeup</option>
              </select>
              <input type="date" className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground mb-4 focus:outline-none focus:border-primary" />
              <button className="w-full bg-primary text-primary-foreground py-3 rounded font-bold text-sm tracking-widest hover:bg-primary/90 transition-colors">
                CONFIRM BOOKING
              </button>
              <p className="text-xs text-muted-foreground text-center mt-3">We will call you back to confirm your time slot.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
