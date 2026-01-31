"use client";

import { useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function CountUp({ end, duration = 2 }: { end: number | string, duration?: number }) {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    // Extract number from string if needed (e.g. "80%" -> 80)
    const target = typeof end === "string" ? parseFloat(end.replace(/[^0-9.]/g, "")) : end;
    const suffix = typeof end === "string" ? end.replace(/[0-9.]/g, "") : "";

    useEffect(() => {
        if (isInView) {
            let start = 0;
            const totalFrames = duration * 60;
            const increment = target / totalFrames;

            const timer = setInterval(() => {
                start += increment;
                if (start >= target) {
                    setCount(target);
                    clearInterval(timer);
                } else {
                    setCount(Math.floor(start));
                }
            }, 1000 / 60);

            return () => clearInterval(timer);
        }
    }, [isInView, target, duration]);

    return <span ref={ref}>{count}{suffix}</span>;
}
