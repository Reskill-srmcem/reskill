import { motion } from "framer-motion";
// Used sparingly: reveals team profiles and event rows once. MotionConfig honours reduced motion.
export function Reveal({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay, ease: [0.2, 0.7, 0.2, 1] }}>{children}</motion.div>
  );
}
