import React from "react"
import { styles } from "../style";
import { motion } from "framer-motion";
import { staggerContainer } from "../utils/motion";

const SectionWrapper = (Component, idName) => function HOC() {
    return (
        <motion.section variants={staggerContainer()} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.25 }}
            className={`${styles.padding} max-w-7xl mx-auto relative z-0 min-h-screen flex flex-col justify-start sm:pt-28 pt-24`}>
            <span className="hash-span" id={idName}>&nbsp;</span>
            <Component />
        </motion.section>
    );
}

export default SectionWrapper