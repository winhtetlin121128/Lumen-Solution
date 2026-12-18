import { motion, useScroll, useSpring } from "motion/react";

function Progressbar({ targetRef }) {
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
      className="absolute left-17.5 lg:left-65 h-[97%]  lg:h-[95%] top-0 bottom-0 w-[3px] bg-[#000000]/60 origin-top"
      style={{ scaleY }}
    />
  );
}

export default Progressbar;