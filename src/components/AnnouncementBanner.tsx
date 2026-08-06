import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles } from "lucide-react";
import grandLaunchPoster from "@/assets/grand-launch-poster.png";

/* ─────────────────────────────────────────
   Small popup that auto-opens on load
───────────────────────────────────────── */
const AnnouncementPopup = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          onClick={() => setShow(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/65 backdrop-blur-sm" />

          {/* Card — smaller: max-w-xs */}
          <motion.div
            initial={{ scale: 0.75, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 30 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative z-10 w-full max-w-xs"
          >
            {/* Shimmer border */}
            <div className="absolute -inset-[2px] rounded-2xl bg-gradient-to-br from-green-400 via-yellow-300 to-green-600 opacity-80 blur-[1.5px]" />

            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white">
              {/* Badge */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20">
                <motion.div
                  animate={{ y: [0, -3, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center gap-1 bg-gradient-to-r from-green-600 to-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg"
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  GRAND LAUNCH · AUG 23
                  <Sparkles className="w-2.5 h-2.5" />
                </motion.div>
              </div>

              {/* Poster */}
              <motion.img
                src={grandLaunchPoster}
                alt="Grand Launch – Shri Shyama Hill Valley Township Phase 2"
                className="w-full object-contain"
                initial={{ filter: "brightness(0.5)" }}
                animate={{ filter: "brightness(1)" }}
                transition={{ duration: 0.7, delay: 0.15 }}
              />

              {/* CTA strip */}
              <div className="bg-gradient-to-r from-green-700 to-emerald-600 px-4 py-2.5 flex items-center justify-between gap-2">
                <p className="text-white text-xs font-semibold leading-tight">
                  23 Aug 2026 · Monarch Banquet, Palwal
                </p>
                <a
                  href="tel:+917065389036"
                  className="shrink-0 bg-yellow-400 hover:bg-yellow-300 text-green-900 font-bold text-xs px-3 py-1.5 rounded-full transition-all hover:scale-105 shadow whitespace-nowrap"
                >
                  Book Now
                </a>
              </div>
            </div>

            {/* Close */}
            <motion.button
              whileHover={{ scale: 1.15, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShow(false)}
              className="absolute -top-3 -right-3 z-20 bg-white text-gray-600 hover:text-red-500 rounded-full w-8 h-8 flex items-center justify-center shadow-xl border border-gray-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ─────────────────────────────────────────
   Permanent homepage section (after Hero)
───────────────────────────────────────── */
export const GrandLaunchSection = () => (
  <section className="py-16 bg-gradient-to-b from-white to-green-50 overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <span className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
          <Sparkles className="w-4 h-4" />
          Upcoming Grand Launch
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          The Wait Is <span className="text-green-600">Now Over!</span>
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          Join us on 23rd August 2026 at Monarch Banquet, Palwal for the grand launch of Shri Shyama Hill Valley Township Phase 2.
        </p>
      </motion.div>

      {/* Poster + glow */}
      <div className="flex justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 40 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, type: "spring", stiffness: 200, damping: 22 }}
          className="relative group"
        >
          {/* Animated glow ring */}
          <motion.div
            className="absolute -inset-3 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: "radial-gradient(ellipse at center, rgba(34,197,94,0.3) 0%, transparent 70%)",
              filter: "blur(12px)",
            }}
          />

          {/* Shimmer border on hover */}
          <div className="absolute -inset-[2px] rounded-3xl bg-gradient-to-br from-green-400 via-yellow-300 to-emerald-500 opacity-0 group-hover:opacity-90 transition-all duration-500 blur-[1px]" />

          <motion.div
            className="relative rounded-3xl overflow-hidden shadow-2xl"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.4 }}
          >
            <img
              src={grandLaunchPoster}
              alt="Grand Launch – Shri Shyama Hill Valley Township Phase 2"
              className="w-full max-w-md md:max-w-lg object-contain"
            />

            {/* Overlay on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-green-900/70 via-transparent to-transparent flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
            >
              <a
                href="tel:+917065389036"
                className="bg-yellow-400 hover:bg-yellow-300 text-green-900 font-bold text-sm px-6 py-3 rounded-full shadow-xl transition-all hover:scale-105"
              >
                📞 Book Your Plot Now
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center mt-8"
      >
        <a
          href="tel:+917065389036"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105 text-sm"
        >
          <Sparkles className="w-4 h-4" />
          Don't Miss This Opportunity — Book Now
          <Sparkles className="w-4 h-4" />
        </a>
      </motion.div>
    </div>
  </section>
);

export default AnnouncementPopup;
