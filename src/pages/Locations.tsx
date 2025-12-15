import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, Clock, Phone, ArrowRight } from "lucide-react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const locations = [
  {
    id: "manhattan",
    name: "Manhattan",
    address: "425 Park Avenue, New York, NY 10022",
    phone: "+1 (212) 555-0100",
    hours: "Mon-Sun: 5:00 PM - 11:00 PM",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    description: "Our flagship location in the heart of Manhattan, offering breathtaking views of Park Avenue.",
  },
  {
    id: "beverly-hills",
    name: "Beverly Hills",
    address: "9560 Wilshire Blvd, Beverly Hills, CA 90212",
    phone: "+1 (310) 555-0200",
    hours: "Mon-Sun: 5:30 PM - 10:30 PM",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop",
    description: "West Coast elegance meets culinary excellence in the heart of Beverly Hills.",
  },
  {
    id: "miami",
    name: "Miami",
    address: "1100 Biscayne Blvd, Miami, FL 33132",
    phone: "+1 (305) 555-0300",
    hours: "Mon-Sun: 6:00 PM - 12:00 AM",
    image: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&h=600&fit=crop",
    description: "Oceanfront dining with stunning views of Biscayne Bay.",
  },
];

const Locations = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-4">
              Our Locations
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
              Find Us in{" "}
              <span className="italic text-gradient-gold">Three Cities</span>
            </h1>
            <p className="font-body text-lg text-foreground/60">
              Each LA Maison location offers a unique atmosphere while maintaining 
              our commitment to exceptional cuisine and impeccable service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Locations List */}
      <section ref={ref} className="pb-32 md:pb-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="space-y-24">
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={location.image}
                      alt={location.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  {/* Decorative frame */}
                  <div className="absolute -inset-4 border border-primary/10 -z-10" />
                </div>

                {/* Content */}
                <div className={`space-y-6 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h2 className="font-display text-3xl md:text-4xl lg:text-5xl">
                    {location.name}
                  </h2>
                  <div className="w-16 h-px bg-gradient-to-r from-primary to-transparent" />
                  <p className="font-body text-foreground/70 text-lg leading-relaxed">
                    {location.description}
                  </p>

                  <div className="space-y-4 pt-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span className="font-body text-foreground/70">{location.address}</span>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span className="font-body text-foreground/70">{location.hours}</span>
                    </div>
                    <div className="flex items-start gap-4">
                      <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                      <span className="font-body text-foreground/70">{location.phone}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button variant="luxury" asChild>
                      <Link to="/reservations">Reserve a Table</Link>
                    </Button>
                    <Button variant="luxuryOutline" asChild>
                      <Link to={`/menu/${location.id}`}>
                        View Menu
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Locations;
