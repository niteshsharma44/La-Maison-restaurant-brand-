import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export const AboutSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 bg-background overflow-hidden max-[420px]:py-24 max-[320px]:py-16"
    >
      {/* Background texture */}
      <div className="absolute inset-0 bg-noise opacity-30" />
      
      <div className="container mx-auto px-6 lg:px-12 max-[420px]:px-4 max-[320px]:px-3">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center max-[420px]:gap-12 max-[320px]:gap-10">
          {/* Left: Story */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="font-body text-sm tracking-[0.3em] uppercase text-primary"
              >
                Our Story
              </motion.span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight max-[420px]:text-3xl max-[320px]:text-2xl">
                Where Tradition Meets{" "}
                <span className="italic text-gradient-gold">Innovation</span>
              </h2>
            </div>

            <div className="w-16 h-px bg-gradient-to-r from-primary to-transparent" />

            <div className="space-y-6 text-foreground/70 font-body text-lg leading-relaxed max-[420px]:text-base max-[320px]:text-sm">
              <p>
                Founded in 2015, LA Maison began as a vision to create an extraordinary 
                dining experience that celebrates the art of gastronomy. Our philosophy 
                is rooted in sourcing the finest seasonal ingredients and transforming 
                them into culinary masterpieces.
              </p>
              <p>
                Each dish tells a story—a harmonious blend of classic techniques 
                and contemporary creativity, curated by our award-winning culinary team.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex gap-12 pt-4"
            >
              <div className="space-y-2">
                <span className="font-display text-4xl text-gradient-gold max-[320px]:text-3xl">3</span>
                <p className="font-body text-sm text-foreground/60 uppercase tracking-wider">Locations</p>
              </div>
              <div className="space-y-2">
                <span className="font-display text-4xl text-gradient-gold max-[320px]:text-3xl">8+</span>
                <p className="font-body text-sm text-foreground/60 uppercase tracking-wider">Years</p>
              </div>
              <div className="space-y-2">
                <span className="font-display text-4xl text-gradient-gold max-[320px]:text-3xl">★★</span>
                <p className="font-body text-sm text-foreground/60 uppercase tracking-wider">Michelin</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Visual Element */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full max-w-full lg:max-w-none max-h-[80vh] overflow-hidden">
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-primary/20" />
              <div className="absolute inset-0 bg-gradient-to-br from-muted to-charcoal flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
                  <p className="font-display text-2xl md:text-3xl italic text-foreground/80">
                    "The art of dining is the art of living well."
                  </p>
                  <p className="font-body text-sm text-primary tracking-wider uppercase">
                    — Chef Laurent Moreau
                  </p>
                  <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mx-auto" />
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border border-primary/10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 border border-primary/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
