"use client";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";

import { Variants } from "framer-motion";

export const fadeInUp: Variants = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
} as any;

export const staggerContainer: Variants = {
    initial: {},
    whileInView: {
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1
        }
    }
};

export const staggerItem: Variants = {
    initial: { opacity: 0, y: 30 },
    whileInView: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } as any
    }
};

export function ScrollReveal({ children, className, delay = 0 }: { children: ReactNode, className?: string, delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay, ease: [0.21, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function ParallaxElement({ children, speed = 0.5, className }: { children: ReactNode, speed?: number, className?: string }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    const springY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 100 * speed]), {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div ref={ref} style={{ y: springY }} className={className}>
            {children}
        </motion.div>
    );
}
