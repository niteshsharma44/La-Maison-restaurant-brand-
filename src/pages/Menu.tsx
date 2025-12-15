import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const menuCategories = [
  {
    name: "Appetizers",
    items: [
      { name: "Wagyu Beef Tartare", description: "Quail egg, capers, shallots, truffle aioli", price: "$38", dietary: ["GF"] },
      { name: "Pan-Seared Foie Gras", description: "Brioche, fig compote, aged balsamic", price: "$45", dietary: [] },
      { name: "Oysters Rockefeller", description: "East coast oysters, spinach, parmesan, anise", price: "$32", dietary: [] },
      { name: "Burrata Salad", description: "Heirloom tomatoes, basil oil, aged balsamic", price: "$28", dietary: ["V", "GF"] },
    ],
  },
  {
    name: "Main Courses",
    items: [
      { name: "Dry-Aged Ribeye", description: "45-day aged, bone marrow butter, seasonal vegetables", price: "$85", dietary: ["GF"] },
      { name: "Maine Lobster", description: "Butter poached, saffron risotto, micro herbs", price: "$78", dietary: ["GF"] },
      { name: "Duck Breast", description: "Cherry gastrique, duck fat potatoes, haricots verts", price: "$56", dietary: ["GF"] },
      { name: "Wild Mushroom Risotto", description: "Arborio rice, truffle oil, aged parmesan", price: "$42", dietary: ["V", "GF"] },
    ],
  },
  {
    name: "Seafood",
    items: [
      { name: "Chilean Sea Bass", description: "Miso glaze, bok choy, ginger-soy reduction", price: "$68", dietary: ["GF"] },
      { name: "Seared Scallops", description: "Cauliflower puree, brown butter, capers", price: "$52", dietary: ["GF"] },
      { name: "Grilled Octopus", description: "Chorizo, fingerling potatoes, smoked paprika", price: "$46", dietary: ["GF"] },
    ],
  },
  {
    name: "Desserts",
    items: [
      { name: "Chocolate Soufflé", description: "Valrhona dark chocolate, vanilla bean ice cream", price: "$24", dietary: ["V"] },
      { name: "Crème Brûlée", description: "Tahitian vanilla, caramelized sugar", price: "$18", dietary: ["V", "GF"] },
      { name: "Tarte Tatin", description: "Caramelized apple, puff pastry, crème fraîche", price: "$20", dietary: ["V"] },
      { name: "Cheese Selection", description: "Artisanal cheeses, honeycomb, dried fruits", price: "$28", dietary: ["V", "GF"] },
    ],
  },
];

const dietaryLabels: Record<string, string> = {
  V: "Vegetarian",
  GF: "Gluten-Free",
  VG: "Vegan",
};

const Menu = () => {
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
              Culinary Excellence
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
              Our <span className="italic text-gradient-gold">Menu</span>
            </h1>
            <p className="font-body text-lg text-foreground/60">
              A curated selection of dishes crafted with the finest seasonal ingredients.
            </p>
            
            {/* Dietary Legend */}
            <div className="flex flex-wrap justify-center gap-6 mt-8">
              {Object.entries(dietaryLabels).map(([key, label]) => (
                <div key={key} className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full border border-primary/40 flex items-center justify-center text-xs text-primary font-body">
                    {key}
                  </span>
                  <span className="text-sm text-foreground/60 font-body">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Menu Content */}
      <section className="pb-32 md:pb-40">
        <div className="container mx-auto px-6 lg:px-12 max-w-4xl">
          <div className="space-y-20">
            {menuCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: categoryIndex * 0.1 }}
              >
                {/* Category Header */}
                <div className="text-center mb-12">
                  <h2 className="font-display text-3xl md:text-4xl text-primary mb-4">
                    {category.name}
                  </h2>
                  <div className="w-24 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mx-auto" />
                </div>

                {/* Items */}
                <div className="space-y-8">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: itemIndex * 0.05 }}
                      className="group border-b border-border/30 pb-8 last:border-0"
                    >
                      <div className="flex justify-between items-start gap-4 mb-2">
                        <div className="flex items-center gap-3">
                          <h3 className="font-display text-xl text-foreground group-hover:text-primary transition-colors duration-300">
                            {item.name}
                          </h3>
                          {item.dietary.length > 0 && (
                            <div className="flex gap-1">
                              {item.dietary.map((tag) => (
                                <span
                                  key={tag}
                                  className="w-5 h-5 rounded-full border border-primary/30 flex items-center justify-center text-[10px] text-primary font-body"
                                  title={dietaryLabels[tag]}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="font-display text-lg text-primary whitespace-nowrap">
                          {item.price}
                        </span>
                      </div>
                      <p className="font-body text-foreground/50 text-sm">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mt-20 pt-12 border-t border-border/30"
          >
            <p className="font-body text-foreground/60 mb-6">
              Ready to experience our cuisine?
            </p>
            <Button variant="luxury" size="lg" asChild>
              <Link to="/reservations">Make a Reservation</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Menu;
