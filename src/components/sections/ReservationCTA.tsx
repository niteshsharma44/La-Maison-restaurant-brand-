import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

export const ReservationCTA = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 overflow-hidden max-[420px]:py-24 max-[320px]:py-16"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-muted via-background to-muted" />
      <div className="absolute inset-0 bg-noise opacity-30" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-px h-32 bg-gradient-to-b from-primary/30 to-transparent" />
      <div className="absolute bottom-0 right-1/4 w-px h-32 bg-gradient-to-t from-primary/30 to-transparent" />

      <div className="container mx-auto px-6 lg:px-12 relative max-[420px]:px-4 max-[320px]:px-3">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          {/* Header */}
          <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-6">
            Make a Reservation
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6 max-[420px]:text-3xl max-[320px]:text-2xl">
            Reserve Your{" "}
            <span className="italic text-gradient-gold">Table</span>
          </h2>
          <p className="font-body text-lg text-foreground/60 max-w-xl mx-auto mb-12 max-[420px]:text-base max-[320px]:text-sm">
            Join us for an unforgettable dining experience. Book your table today 
            and let us create lasting memories.
          </p>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 mb-12 max-[420px]:gap-6 max-[320px]:gap-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-body text-xs text-foreground/50 uppercase tracking-wider">Easy Booking</p>
                <p className="font-display text-sm text-foreground">Online Reservations</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-body text-xs text-foreground/50 uppercase tracking-wider">Open Daily</p>
                <p className="font-display text-sm text-foreground">5:00 PM - 11:00 PM</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full border border-primary/30 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-body text-xs text-foreground/50 uppercase tracking-wider">Private Events</p>
                <p className="font-display text-sm text-foreground">Available Upon Request</p>
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row justify-center gap-4 max-[420px]:gap-3"
          >
            <Button
              variant="luxury"
              size="xl"
              className="max-[420px]:w-full max-[360px]:text-sm max-[320px]:text-xs"
              asChild
            >
              <Link to="/reservations">Book a Table</Link>
            </Button>
            <Button
              variant="luxuryOutline"
              size="xl"
              className="max-[420px]:w-full max-[360px]:text-sm max-[320px]:text-xs"
              asChild
            >
              <Link to="/contact">Contact Us</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
