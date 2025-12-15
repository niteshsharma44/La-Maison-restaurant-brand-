import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const events = [
  {
    id: "wine-dinner",
    title: "Bordeaux Wine Dinner",
    date: "December 28, 2025",
    time: "7:00 PM",
    location: "Manhattan",
    description: "An exclusive five-course dinner paired with premier Bordeaux wines, curated by our sommelier.",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&h=600&fit=crop",
    price: "$250 per person",
  },
  {
    id: "new-years-eve",
    title: "New Year's Eve Gala",
    date: "December 31, 2025",
    time: "8:00 PM",
    location: "All Locations",
    description: "Ring in the new year with a spectacular seven-course tasting menu and champagne celebration.",
    image: "https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=800&h=600&fit=crop",
    price: "$450 per person",
  },
  {
    id: "truffle-experience",
    title: "Winter Truffle Experience",
    date: "January 15, 2026",
    time: "7:30 PM",
    location: "Beverly Hills",
    description: "A decadent journey through the world of truffles with our chef's specially crafted menu.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
    price: "$325 per person",
  },
];

const Events = () => {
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
              Special Occasions
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
              Upcoming <span className="italic text-gradient-gold">Events</span>
            </h1>
            <p className="font-body text-lg text-foreground/60">
              Join us for exclusive culinary experiences and celebrations 
              designed to create lasting memories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="pb-32 md:pb-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="space-y-16">
            {events.map((event, index) => (
              <motion.article
                key={event.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group"
              >
                <div className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}>
                  {/* Image */}
                  <div className="relative overflow-hidden">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                    </div>
                    {/* Date badge */}
                    <div className="absolute top-6 left-6 bg-background/90 backdrop-blur-sm px-4 py-3 border border-border/50">
                      <p className="font-display text-lg text-primary">{event.date.split(",")[0].split(" ")[1]}</p>
                      <p className="font-body text-xs text-foreground/60 uppercase tracking-wider">{event.date.split(" ")[0]}</p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-6">
                    <h2 className="font-display text-2xl md:text-3xl lg:text-4xl group-hover:text-primary transition-colors duration-300">
                      {event.title}
                    </h2>
                    <div className="w-12 h-px bg-gradient-to-r from-primary to-transparent" />
                    <p className="font-body text-foreground/70 leading-relaxed">
                      {event.description}
                    </p>

                    <div className="space-y-3 pt-2">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-4 h-4 text-primary" />
                        <span className="font-body text-sm text-foreground/70">{event.date}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="font-body text-sm text-foreground/70">{event.time}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-primary" />
                        <span className="font-body text-sm text-foreground/70">{event.location}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <span className="font-display text-xl text-primary">{event.price}</span>
                      <Button variant="luxuryOutline" asChild>
                        <Link to={`/reservations?event=${event.id}`}>
                          Reserve Seats
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Private Events CTA */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-24 text-center p-12 border border-border/30 bg-muted/20"
          >
            <h3 className="font-display text-2xl md:text-3xl mb-4">
              Planning a <span className="text-gradient-gold italic">Private Event</span>?
            </h3>
            <p className="font-body text-foreground/60 max-w-xl mx-auto mb-8">
              Our private dining rooms are perfect for celebrations, corporate events, 
              and intimate gatherings. Contact us to create a bespoke experience.
            </p>
            <Button variant="luxury" size="lg" asChild>
              <Link to="/contact">Inquire Now</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Events;
