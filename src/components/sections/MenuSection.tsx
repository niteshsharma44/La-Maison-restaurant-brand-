import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const menuHighlights = [
  {
    category: "Appetizers",
    items: [
      { name: "Wagyu Beef Tartare", description: "Quail egg, capers, shallots, truffle aioli", price: "$38" },
      { name: "Pan-Seared Foie Gras", description: "Brioche, fig compote, aged balsamic", price: "$45" },
    ],
  },
  {
    category: "Main Courses",
    items: [
      { name: "Dry-Aged Ribeye", description: "45-day aged, bone marrow butter, seasonal vegetables", price: "$85" },
      { name: "Maine Lobster", description: "Butter poached, saffron risotto, micro herbs", price: "$78" },
    ],
  },
  {
    category: "Desserts",
    items: [
      { name: "Chocolate Soufflé", description: "Valrhona dark chocolate, vanilla bean ice cream", price: "$24" },
      { name: "Crème Brûlée", description: "Tahitian vanilla, caramelized sugar", price: "$18" },
    ],
  },
];

export const MenuSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-40 bg-background overflow-hidden max-[420px]:py-24 max-[320px]:py-16"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-noise opacity-20" />
      
      <div className="container mx-auto px-6 lg:px-12 max-[420px]:px-4 max-[320px]:px-3">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24 max-[420px]:mb-12 max-[320px]:mb-10"
        >
          <span className="font-body text-sm tracking-[0.3em] uppercase text-primary block mb-4">
            Culinary Excellence
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl max-[420px]:text-3xl max-[320px]:text-2xl">
            Our <span className="italic text-gradient-gold">Signature</span> Menu
          </h2>
          <p className="font-body text-foreground/60 mt-6 max-w-xl mx-auto max-[420px]:text-sm max-[320px]:text-xs">
            A curated selection of our chef's finest creations, crafted with passion 
            and the world's most exceptional ingredients.
          </p>
        </motion.div>

        {/* Menu Categories */}
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16 max-[420px]:gap-8 max-[320px]:gap-6">
          {menuHighlights.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 + categoryIndex * 0.15 }}
              className="space-y-8 max-[420px]:space-y-6"
            >
              {/* Category Header */}
              <div className="text-center">
                <h3 className="font-display text-2xl lg:text-3xl text-primary mb-2 max-[420px]:text-xl max-[320px]:text-lg">
                  {category.category}
                </h3>
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto" />
              </div>

              {/* Items */}
              <div className="space-y-8 max-[420px]:space-y-6">
                {category.items.map((item, itemIndex) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + categoryIndex * 0.15 + itemIndex * 0.1 }}
                    className="group"
                  >
                    <div className="flex justify-between items-baseline mb-2 gap-3">
                      <h4 className="font-display text-lg text-foreground group-hover:text-primary transition-colors duration-300 max-[320px]:text-base">
                        {item.name}
                      </h4>
                      <span className="font-body text-primary text-sm font-medium max-[320px]:text-xs">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-body text-sm text-foreground/50 max-[320px]:text-xs">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : {}}
          transition={{ duration: 1, delay: 0.8 }}
          className="w-full max-w-md h-px bg-gradient-to-r from-transparent via-border to-transparent mx-auto mt-20 mb-12"
        />

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center"
        >
          <Button variant="luxury" size="lg" asChild>
            <Link to="/menu">
              View Full Menu
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
