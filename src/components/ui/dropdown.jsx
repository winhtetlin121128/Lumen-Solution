
import { motion, AnimatePresence } from "motion/react";

export default function Dropdown({ isDropdown, setIsDropdown }) {
    return (
        <AnimatePresence>
            {isDropdown && (
                <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{
                        duration: 0.25,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="w-full lg:w-320 absolute h-50 bg-[#ffffff]/90 top-18 overflow-hidden"
                >
                    <div className="p-5">

                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
