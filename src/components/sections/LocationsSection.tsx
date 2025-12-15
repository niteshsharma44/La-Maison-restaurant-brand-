import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const locations = [
  {
    id: "manhattan",
    name: "Manhattan",
    address: "425 Park Avenue, New York, NY 10022",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    description: "Our flagship location in the heart of Manhattan",
  },
  {
    id: "beverly-hills",
    name: "Beverly Hills",
    address: "9560 Wilshire Blvd, Beverly Hills, CA 90212",
    image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&h=600&fit=crop",
    description: "West Coast elegance meets culinary excellence",
  },
  {
    id: "miami",
    name: "Miami",
    address: "1100 Biscayne Blvd, Miami, FL 33132",
    image: "https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?w=800&h=600&fit=crop",
    description: "Oceanfront dining with stunning views",
  },
];

export const LocationsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 bg-muted/30 max-[420px]:py-24 max-[320px]:py-16"
    >
      <div className="container mx-auto px-6 lg:px-12 max-[420px]:px-4 max-[320px]:px-3">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24 max-[420px]:mb-12 max-[320px]:mb-10"
        >
          <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-4">
            Our Locations
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl max-[420px]:text-3xl max-[320px]:text-2xl">
            Three Cities,{" "}
            <span className="italic text-gradient-gold">One Experience</span>
          </h2>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-[420px]:gap-6 max-[320px]:gap-5">
          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              <Link to={`/locations/${location.id}`} className="block">
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden mb-6 max-[320px]:mb-4">
                  <img
                    src={location.image}
                    alt={location.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* View button */}
                  <div className="absolute bottom-6 left-6 right-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="opacity-0 group-hover:opacity-100 transition-all duration-300"
                    >
                      <Button variant="luxury" size="sm" className="w-full">
                        Explore Location
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </motion.div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3 max-[320px]:space-y-2">
                  <h3 className="font-display text-2xl lg:text-3xl group-hover:text-primary transition-colors duration-300 max-[320px]:text-xl">
                    {location.name}
                  </h3>
                  <p className="font-body text-foreground/60 text-sm leading-relaxed max-[320px]:text-xs">
                    {location.description}
                  </p>
                  <div className="flex items-center gap-2 text-foreground/50 max-[320px]:gap-1.5">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="font-body text-xs tracking-wide max-[320px]:text-[11px]">
                      {location.address}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <Button
            variant="luxuryOutline"
            size="lg"
            className="max-[420px]:w-full max-[360px]:text-sm max-[320px]:text-xs"
            asChild
          >
            <Link to="/locations">
              View All Locations
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
