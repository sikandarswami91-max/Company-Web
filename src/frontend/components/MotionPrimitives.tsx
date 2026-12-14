import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type Variants,
} from 'motion/react';

export const NATURAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export const STAGGER_GRID_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const STAGGER_CARD_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.48,
      ease: NATURAL_EASE,
    },
  },
};

interface RevealProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  delay?: number;
  yOffset?: number;
  direction?: 'up' | 'left' | 'right';
}

export const SectionReveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  yOffset = 22,
  direction = 'up',
  className = '',
  ...props
}) => {
  const prefersReducedMotion = useReducedMotion();

  const initialOffset =
    direction === 'left'
      ? { opacity: 0, x: -28 }
      : direction === 'right'
        ? { opacity: 0, x: 28 }
        : { opacity: 0, y: yOffset };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : initialOffset}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.52,
        delay,
        ease: NATURAL_EASE,
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
};

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
}

export const StaggerGrid: React.FC<StaggerGridProps> = ({
  children,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={STAGGER_GRID_VARIANTS}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface StaggerCardItemProps {
  children: React.ReactNode;
  className?: string;
}

export const StaggerCardItem: React.FC<StaggerCardItemProps> = ({
  children,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      variants={
        prefersReducedMotion
          ? { hidden: { opacity: 1 }, visible: { opacity: 1 } }
          : STAGGER_CARD_VARIANTS
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  maxTilt = 4,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [canTilt, setCanTilt] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]),
    { stiffness: 260, damping: 24 }
  );
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]),
    { stiffness: 260, damping: 24 }
  );

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) {
      setCanTilt(false);
      return;
    }
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    setCanTilt(finePointer.matches);
    const onChange = (e: MediaQueryListEvent) => setCanTilt(e.matches && !prefersReducedMotion);
    finePointer.addEventListener('change', onChange);
    return () => finePointer.removeEventListener('change', onChange);
  }, [prefersReducedMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        canTilt
          ? {
              transformPerspective: 1000,
              rotateX,
              rotateY,
            }
          : undefined
      }
      whileHover={prefersReducedMotion ? undefined : { y: -5, scale: 1.015 }}
      transition={{ duration: 0.2, ease: NATURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right';
}

export const ImageRevealFrame: React.FC<ImageRevealProps> = ({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) => {
  const prefersReducedMotion = useReducedMotion();

  const initialState =
    direction === 'left'
      ? { opacity: 0, x: -28, scale: 1.04 }
      : direction === 'right'
        ? { opacity: 0, x: 28, scale: 1.04 }
        : { opacity: 0, y: 18, scale: 1.04 };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: NATURAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  suffix = '',
  durationMs = 950,
}) => {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplayValue(target);
      return;
    }

    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target, durationMs, prefersReducedMotion]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}
      {suffix}
    </span>
  );
};

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2.5px] w-full bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#2563EB] origin-left"
    />
  );
};

interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  maxWidth?: string;
}

const HEADING_CONTAINER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const KICKER_FROM_RIGHT_VARIANTS: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.45, ease: NATURAL_EASE },
  },
};

const TITLE_FROM_LEFT_VARIANTS: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: NATURAL_EASE },
  },
};

const PARAGRAPH_SLIDE_UP_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: NATURAL_EASE },
  },
};

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  align = 'left',
  maxWidth = 'max-w-2xl',
}) => {
  const prefersReducedMotion = useReducedMotion();
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';
  const staticVariant = { hidden: { opacity: 1 }, visible: { opacity: 1 } };

  return (
    <motion.div
      initial={prefersReducedMotion ? 'visible' : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={HEADING_CONTAINER_VARIANTS}
      className={`flex flex-col ${alignment} ${maxWidth}`}
    >
      <motion.span
        variants={prefersReducedMotion ? staticVariant : KICKER_FROM_RIGHT_VARIANTS}
        className="text-sm font-semibold tracking-wide text-[#2563EB] mb-2.5"
      >
        {kicker}
      </motion.span>
      <motion.h2
        variants={prefersReducedMotion ? staticVariant : TITLE_FROM_LEFT_VARIANTS}
        className="text-3xl sm:text-4xl font-bold tracking-tight text-[#172554] leading-[1.18]"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={prefersReducedMotion ? staticVariant : PARAGRAPH_SLIDE_UP_VARIANTS}
          className="mt-4 text-base sm:text-lg text-[#475569] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
};
