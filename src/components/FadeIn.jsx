import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export default function FadeIn({ children, delay = 0, direction = "up", style = {} }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 28 : direction === "down" ? -28 : 0,
      x: direction === "left" ? 28 : direction === "right" ? -28 : 0,
    },
    visible: { opacity: 1, y: 0, x: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={variants}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
      style={style}
    >
      {children}
    </motion.div>
  );
}
