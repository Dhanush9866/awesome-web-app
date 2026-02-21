import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import serviceHair from "@/assets/service-hair.jpg";
import serviceSkin from "@/assets/service-skin.jpg";
import serviceBridal from "@/assets/service-bridal.jpg";
import serviceAcademy from "@/assets/service-academy.jpg";

interface ServiceItem {
  name: string;
  desc: string;
  price: string;
}

interface ServiceCategory {
  title: string;
  image: string;
  items: ServiceItem[];
}

const categories: ServiceCategory[] = [
  {
    title: "Hair Mastery",
    image: serviceHair,
    items: [
      { name: "DESIGNER HAIRCUT & STYLING", desc: "Consultation, wash, cut, and signature blowout", price: "$65+" },
      { name: "GLOBAL COLOR TRANSFORMATION", desc: "Full head color using premium ammonia-free dyes", price: "$120+" },
      { name: "KERATIN SMOOTH RITUAL", desc: "Deep protein treatment for frizz-free brilliance", price: "$250+" },
      { name: "BALAYAGE & HIGHLIGHTS", desc: "Hand-painted sun-kissed dimension", price: "$180+" },
    ],
  },
  {
    title: "Skin Rituals",
    image: serviceSkin,
    items: [
      { name: "HYDRA-GLOW FACIAL", desc: "Deep cleansing and intensive hydration infusion", price: "$95" },
      { name: "ADVANCED ANTI-AGING", desc: "Targeted therapy for skin firming and rejuvenation", price: "$140" },
      { name: "OXYGEN INFUSION THERAPY", desc: "Instant brightness for tired, dull skin", price: "$110" },
      { name: "ORGANIC DETOX PEEL", desc: "Natural exfoliation for clear, refined texture", price: "$85" },
    ],
  },
  {
    title: "Bridal Artistry",
    image: serviceBridal,
    items: [
      { name: "SIGNATURE BRIDAL LOOK", desc: "HD Makeup, hairstyling, and draping services", price: "$450+" },
      { name: "AIRBRUSH EXCELLENCE", desc: "Flawless long-wear finish for high-definition photography", price: "$600+" },
      { name: "PRE-BRIDAL GLOW PACKAGE", desc: "3-week intensive skin and hair preparation", price: "$350" },
      { name: "GROOM'S SIGNATURE GROOMING", desc: "Haircut, beard spa, and skin balancing", price: "$150" },
    ],
  },
  {
    title: "Academy Training",
    image: serviceAcademy,
    items: [
      { name: "ADVANCED HAIR ARTISTRY", desc: "12-week intensive masterclass for stylists", price: "Enquire" },
      { name: "PROFESSIONAL MAKEUP ARTIST", desc: "Bridal, editorial, and fashion makeup certification", price: "Enquire" },
      { name: "ESTHETICIAN FOUNDATIONS", desc: "Skin science and advanced facial techniques", price: "Enquire" },
      { name: "SALON MANAGEMENT", desc: "Business operations for luxury beauty entrepreneurs", price: "Enquire" },
    ],
  },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-28 pb-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <span className="text-primary text-xs font-bold tracking-widest">THE EXPERIENCE</span>
          <h1 className="font-heading text-4xl md:text-5xl font-bold mt-3">
            Our Service <em className="italic text-primary">Menu</em>
          </h1>
          <p className="text-muted-foreground mt-4 max-w-lg mx-auto">
            Indulge in our curated selection of premium beauty and wellness treatments, delivered by industry experts using the finest products.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat) => (
              <div key={cat.title} className="bg-card rounded-lg border border-border overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-semibold mb-5">{cat.title}</h3>
                  <div className="space-y-4">
                    {cat.items.map((item) => (
                      <div key={item.name} className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold tracking-wide text-foreground">{item.name}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
                        </div>
                        <span className={`text-sm font-bold shrink-0 ${item.price === "Enquire" ? "text-primary" : "text-primary"}`}>
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background text-center">
        <h2 className="font-heading text-3xl font-bold mb-6">Ready for your transformation?</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/contact" className="bg-primary text-primary-foreground px-8 py-3 font-bold text-sm tracking-wider rounded hover:bg-primary/90 transition-colors">
            BOOK ONLINE NOW
          </Link>
          <a href="tel:8179788921" className="border border-foreground text-foreground px-8 py-3 font-bold text-sm tracking-wider rounded hover:bg-foreground/10 transition-colors">
            CALL 8179788921
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
