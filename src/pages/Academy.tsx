import { useState } from "react";
import { MapPin, Award, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import heroAcademy from "@/assets/hero-academy.jpg";
import serviceHair from "@/assets/service-hair.jpg";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceSkin from "@/assets/service-skin.jpg";
import serviceAcademy from "@/assets/service-academy.jpg";

const courses = [
  { title: "Advanced Hair Styling", duration: "6 MONTHS", image: serviceHair },
  { title: "Master Makeup Artistry", duration: "8 MONTHS", image: serviceBridal },
  { title: "Professional Esthetician", duration: "4 MONTHS", image: serviceSkin },
  { title: "Salon Management", duration: "3 MONTHS", image: serviceAcademy },
  { title: "Nail Artistry & Care", duration: "1 MONTH", image: serviceHair },
  { title: "Bridal Specialist", duration: "2 MONTHS", image: serviceBridal },
];

const Academy = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", course: "", message: "" });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative h-[70vh] flex items-center">
        <div className="absolute inset-0">
          <img src={heroAcademy} alt="Academy" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-background/70" />
        </div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="max-w-lg">
            <span className="inline-block bg-primary text-primary-foreground text-xs font-bold tracking-wider px-4 py-1.5 rounded-full mb-4">
              ✦ EMPOWERING FUTURE STYLISTS
            </span>
            <h1 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-4">
              Master the Art of <em className="italic text-primary">Beauty & Style</em>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Just Curlz Academy offers industry-leading certification programs designed to transform your passion into a professional career.
            </p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary text-xs font-bold tracking-widest">PROFESSIONAL COURSES</span>
            <h2 className="font-heading text-3xl font-bold mt-3">Our Academy Modules</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((c) => (
              <div key={c.title} className="bg-card rounded-lg border border-border overflow-hidden group">
                <div className="relative h-48 overflow-hidden">
                  <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-background/40" />
                  <div className="absolute bottom-4 left-4">
                    <span className="text-xs text-primary font-bold tracking-wider">DURATION: {c.duration}</span>
                    <h3 className="font-heading text-lg font-semibold text-foreground">{c.title}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <button className="w-full bg-primary text-primary-foreground py-2.5 rounded font-bold text-xs tracking-wider hover:bg-primary/90 transition-colors">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose + Admissions */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="font-heading text-3xl font-bold mb-8">
                Why Choose <em className="italic text-primary">Just Curlz</em> Academy?
              </h2>
              <div className="space-y-6">
                {[
                  { icon: MapPin, title: "Global Certification", desc: "Our certificates are recognized by leading salon chains and international beauty boards." },
                  { icon: Users, title: "Industry Expert Mentors", desc: "Learn directly from stylists and therapists with decades of field experience." },
                  { icon: Award, title: "100% Placement Support", desc: "We assist our top graduates in securing roles at premium salons and spas." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-card rounded-lg p-8 border border-border">
              <h3 className="font-heading text-xl font-semibold mb-6">Admissions Open</h3>
              <p className="text-sm text-muted-foreground mb-6">Take the first step towards a glamorous career. Submit your inquiry and our counselor will guide you.</p>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <input placeholder="Full Name" className="bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                <input placeholder="Phone Number" className="bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
              </div>
              <input placeholder="Email Address" className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground mb-4 focus:outline-none focus:border-primary" />
              <select className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-muted-foreground mb-4 focus:outline-none focus:border-primary">
                <option>Interested Course</option>
                <option>Advanced Hair Styling</option>
                <option>Master Makeup Artistry</option>
                <option>Professional Esthetician</option>
                <option>Salon Management</option>
              </select>
              <textarea placeholder="Any specific questions?" rows={3} className="w-full bg-secondary border border-border rounded px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground mb-4 focus:outline-none focus:border-primary resize-none" />
              <button className="w-full bg-primary text-primary-foreground py-3 rounded font-bold text-sm tracking-widest hover:bg-primary/90 transition-colors">
                REQUEST COURSE BROCHURE
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Academy;
