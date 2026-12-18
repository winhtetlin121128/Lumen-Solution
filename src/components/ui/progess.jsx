
import { motion, useScroll, useSpring } from "motion/react";

function ScrollProgress({ targetRef }) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="absolute left-65 top-0 bottom-0 w-[3px] bg-[#000000]/60 origin-top"
      style={{ scaleY }}
    />
  );
}

export default ScrollProgress;
