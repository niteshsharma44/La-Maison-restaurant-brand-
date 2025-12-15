import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Instagram, Facebook, Twitter } from "lucide-react";

const footerLinks = {
  explore: [
    { name: "Our Story", path: "/about" },
    { name: "Locations", path: "/locations" },
    { name: "Menu", path: "/menu" },
    { name: "Events", path: "/events" },
  ],
  visit: [
    { name: "Manhattan", path: "/locations/manhattan" },
    { name: "Beverly Hills", path: "/locations/beverly-hills" },
    { name: "Miami", path: "/locations/miami" },
  ],
  connect: [
    { name: "Contact", path: "/contact" },
    { name: "Reservations", path: "/reservations" },
    { name: "Private Events", path: "/events" },
    { name: "Careers", path: "/careers" },
  ],
};

export const Footer = () => {
  return (
    <footer className="relative bg-muted/20 border-t border-border/50">
      {/* Main Footer */}
      <div className="container mx-auto px-6 lg:px-12 py-16 md:py-24 max-[420px]:px-4 max-[320px]:px-3 max-[420px]:py-14 max-[320px]:py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 max-[420px]:gap-10 max-[320px]:gap-8">
          {/* Brand */}
          <div className="lg:col-span-2 space-y-6">
            <Link to="/" className="inline-block">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="font-display text-3xl tracking-wider max-[320px]:text-2xl"
              >
                <span className="text-gradient-gold">LA</span>
                <span className="text-foreground ml-1">Maison</span>
              </motion.div>
            </Link>
            <p className="font-body text-foreground/60 max-w-sm leading-relaxed max-[320px]:text-sm">
              A refined dining experience where tradition meets innovation. 
              Three locations, one extraordinary journey.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://instagram.com/niteshsharma.uiux"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-border rounded-full flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-border rounded-full flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-border rounded-full flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-6">
            <h4 className="font-display text-lg text-primary">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-foreground/60 hover:text-foreground transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-display text-lg text-primary">Visit</h4>
            <ul className="space-y-3">
              {footerLinks.visit.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-foreground/60 hover:text-foreground transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-display text-lg text-primary">Connect</h4>
            <ul className="space-y-3">
              {footerLinks.connect.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-foreground/60 hover:text-foreground transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border/30">
        <div className="container mx-auto px-6 lg:px-12 py-6 max-[420px]:px-4 max-[320px]:px-3">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 max-[320px]:text-center">
            <p className="font-body text-xs text-foreground/40">
              © {new Date().getFullYear()} LA Maison. All rights reserved by <a href="http://nitesh44.netlify.app" target="_blank" rel="noopener noreferrer">Nitesh Sharma</a>.
            </p>
            <div className="flex gap-6">
              <Link
                to="/privacy"
                className="font-body text-xs text-foreground/40 hover:text-foreground/60 transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="font-body text-xs text-foreground/40 hover:text-foreground/60 transition-colors"
              >
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
