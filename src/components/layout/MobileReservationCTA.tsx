import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const MobileReservationCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the hero section
      setIsVisible(window.scrollY > window.innerHeight);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 left-0 right-0 z-40 lg:hidden"
        >
          <div className="bg-background/95 backdrop-blur-lg border-t border-border/50 p-4 max-[320px]:p-3">
            <Button
              variant="luxury"
              size="lg"
              className="w-full max-[360px]:text-sm max-[320px]:text-xs"
              asChild
            >
              <Link to="/reservations">Reserve a Table</Link>
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
