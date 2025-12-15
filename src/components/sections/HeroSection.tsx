import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import heroVideo from "@/assets/Create_a_cinematic_202512151155_w5gx6.mp4";

export const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoDuration, setVideoDuration] = useState(0);
  const rafId = useRef<number | null>(null);
  const pendingTime = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll-based transformations
  const scale = useTransform(scrollYProgress, [0, 0.6], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.6])
  const y = useTransform(scrollYProgress, [0, 0.6], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 0.4], [0, -50]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Scrub video based on scroll position (forward on down, backward on up)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!videoRef.current || !videoDuration) return;

    // requestAnimationFrame to avoid thrashing layout on rapid scroll
    pendingTime.current = latest * videoDuration;

    if (rafId.current === null) {
      rafId.current = requestAnimationFrame(() => {
        rafId.current = null;
        const videoEl = videoRef.current;
        const targetTime = pendingTime.current;
        if (!videoEl || targetTime == null) return;

        // Only seek when metadata is ready to avoid stutter
        if (videoEl.readyState >= 2) {
          videoEl.currentTime = targetTime;
        }
      });
    }
  });

  // Store duration once video metadata is ready
  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const handleLoaded = () => setVideoDuration(videoEl.duration || 0);
    videoEl.addEventListener("loadedmetadata", handleLoaded);

    return () => videoEl.removeEventListener("loadedmetadata", handleLoaded);
  }, []);

  useEffect(() => {
    if (!videoRef.current || !videoDuration) return;
    videoRef.current.currentTime = scrollYProgress.get() * videoDuration;
  }, [scrollYProgress, videoDuration]);

  // Cleanup any queued RAF on unmount
  useEffect(() => {
    return () => {
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative h-[300vh] max-[360px]:h-[260vh] max-[289px]:h-[220vh]"
    >
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* WebP Animation Background */}
        <motion.div
          style={{ scale, opacity }}
          className="absolute inset-0"
        >
          <video
            ref={videoRef}
            src={heroVideo}
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/20 to-background" />
          <div className="absolute inset-0 bg-background/30" />
        </motion.div>

        {/* Hero Content */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 max-[420px]:px-5 max-[360px]:px-4 max-[320px]:px-3"
        >
          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mb-8"
          />

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl tracking-wide luxury-text-shadow max-w-5xl max-[420px]:text-4xl max-[360px]:text-3xl max-[320px]:text-2xl"
          >
            <span className="block text-foreground">A Refined</span>
            <span className="block text-gradient-gold italic mt-2">Dining Experience</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-body text-lg md:text-xl text-foreground/70 mt-6 md:mt-8 max-w-xl tracking-wide max-[420px]:text-base max-[360px]:text-sm max-[320px]:text-xs max-[420px]:max-w-sm"
          >
            Crafted flavors. Timeless elegance.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-10 md:mt-12 w-full max-w-xl max-[420px]:gap-3"
          >
            <Button
              variant="luxury"
              size="lg"
              className="max-[420px]:w-full max-[360px]:text-sm max-[320px]:text-xs"
              asChild
            >
              <Link to="/reservations">Reserve a Table</Link>
            </Button>
            <Button
              variant="luxuryOutline"
              size="lg"
              className="max-[420px]:w-full max-[360px]:text-sm max-[320px]:text-xs"
              asChild
            >
              <Link to="/menu">View Menu</Link>
            </Button>
          </motion.div>

          {/* Decorative Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent mt-12"
          />
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          style={{ opacity: textOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="font-body text-xs tracking-widest uppercase text-foreground/50">
              Scroll to Explore
            </span>
            <ChevronDown className="w-5 h-5 text-primary/70" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
