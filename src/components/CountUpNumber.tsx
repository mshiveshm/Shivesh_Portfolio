import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface CountUpNumberProps {
  end: number;
  duration?: number;
  suffix?: string;
  inView: boolean;
}

const CountUpNumber = ({ end, duration = 2000, suffix = '', inView }: CountUpNumberProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [end, duration, inView]);

  return (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: inView ? 1 : 0 }}
      className="font-bold text-2xl text-blue-400"
    >
      {count}{suffix}
    </motion.span>
  );
};

export default CountUpNumber;