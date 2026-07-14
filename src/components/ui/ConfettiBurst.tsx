// ConfettiBurst.tsx
import React from "react";
import { motion } from "framer-motion";

type ShapeType = "star" | "streamer" | "rectangle" | "dot";

type Particle = {
  id: string;
  // horizontal spread
  x: number;
  // how high it shoots up (negative y)
  upY: number;
  // how far it falls (positive y)
  fallY: number;
  // extra sway during fall
  sway: number;
  rotateA: number;
  rotateB: number;
  size: number;
  color: string;
  shape: ShapeType;
  duration: number;
  delay: number;
};

interface ConfettiBurstProps {
  active: boolean;
  rate?: number; // particles per second
  emitMs?: number; // how long to emit
}

// tweak these if needed
const BLUE_SHADES = [
  "#0A84FF",
  "#007AFF",
  "#5AC8FA",
  "#64D2FF",
  "#1E40AF",
  "#2563EB",
  "#3B82F6",
  "#60A5FA",
  "#93C5FD",
];

const SHAPES: ShapeType[] = ["star", "streamer", "rectangle", "dot"];

const ConfettiBurst: React.FC<ConfettiBurstProps> = ({
  active,
  rate = 16,
  emitMs = 2000, // video feels like ~1.5–2.5s emission
}) => {
  const [items, setItems] = React.useState<Particle[]>([]);

  React.useEffect(() => {
    if (!active) {
      setItems([]);
      return;
    }

    setItems([]);

    const intervalMs = Math.max(40, Math.floor(1000 / rate));

    const interval = window.setInterval(() => {
      const p = createParticle();

      setItems((prev) => {
        // keep it safe if someone leaves it running
        const MAX = 180;
        if (prev.length >= MAX) return [...prev.slice(prev.length - (MAX - 1)), p];
        return [...prev, p];
      });

      // remove after it finishes (video fades away)
      window.setTimeout(() => {
        setItems((prev) => prev.filter((x) => x.id !== p.id));
      }, (p.delay + p.duration) * 1000 + 200);
    }, intervalMs);

    const stopTimer = window.setTimeout(() => {
      window.clearInterval(interval);
    }, emitMs);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(stopTimer);
    };
  }, [active, rate, emitMs]);

  return (
    <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 z-30">
      {items.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{ willChange: "transform, opacity" }}
          initial={{ x: 0, y: 0, opacity: 0, rotate: 0, scale: 0.9 }}
          animate={{
            // Video-style: pop up → hang → fall + sway
            x: [0, p.x, p.x + p.sway, p.x - p.sway * 0.6],
            y: [0, p.upY, p.upY * 0.45, p.fallY],
            opacity: [0, 1, 1, 0],
            rotate: [p.rotateA, p.rotateB],
            scale: [0.9, 1, 1, 0.95],
          }}
          transition={{
            delay: p.delay,
            duration: p.duration,
            // a slightly snappy lift, then gravity fall
            times: [0, 0.25, 0.55, 1],
            ease: ["easeOut", "easeOut", "easeIn"],
          }}
        >
          <ConfettiShape type={p.shape} color={p.color} size={p.size} />
        </motion.div>
      ))}
    </div>
  );
};

export default ConfettiBurst;

/* ---------------- Shapes (illustrated like your PNG) ---------------- */

function ConfettiShape({
  type,
  color,
  size,
}: {
  type: ShapeType;
  color: string;
  size: number;
}) {
  switch (type) {
    case "star":
      return (
    <svg
      width={size * 1.5}
      height={size}
      viewBox="0 0 24 10"
      style={{ display: "block" }}
    >
      <path
        d="M3 6 Q12 2 21 6"
        stroke={color}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );

    case "rectangle":
       return (
    <svg
      width={size * 1.4}
      height={size}
      viewBox="0 0 20 10"
      style={{ display: "block" }}
    >
      <rect
        x="2"
        y="2"
        width="16"
        height="6"
        rx="2"
        ry="2"
        fill={color}
      />
    </svg>
  );

   case "streamer": //streamer
      return (
        <svg
          width={size * 3}
          height={size * 2.5}
          viewBox="0 0 24 80"
          style={{ display: "block" }}
        >
          <path
            d="
              M12 4
              C 4 10, 20 18, 12 26
              C 4 34, 20 42, 12 50
              C 4 58, 20 66, 12 74
            "
            stroke={color}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default: // dot
      return (
        <svg
          width={size * 1}
          height={size * 1}
          viewBox="0 0 16 16"
          style={{ display: "block" }}
        >
          <circle cx="8" cy="8" r="6" fill={color} />
        </svg>
      );
  }
}

/* ---------------- Particle factory (video motion tuning) ---------------- */

function createParticle(): Particle {
  // spread mostly upward and outward
  const angle =
    -Math.PI / 2 + (Math.random() * Math.PI * 0.9 - Math.PI * 0.45);
  const spread = 60 + Math.random() * 120;

  const x = Math.cos(angle) * spread;

  // shoot up then fall down
  const up = -(70 + Math.random() * 110); // negative = up
  const fall = 120 + Math.random() * 220; // positive = down

  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  const sizeBase = shape === "streamer" ? 11 : 6;
  const size = sizeBase + Math.random() * 7;

  return {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    x,
    upY: up,
    fallY: fall,
    sway: 10 + Math.random() * 18,
    rotateA: Math.random() * 60 - 30,
    rotateB: (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 360),
    size,
    color: BLUE_SHADES[Math.floor(Math.random() * BLUE_SHADES.length)],
    shape,
    duration: 1.6 + Math.random() * 0.9, // 1.6–2.5s feels like the video
    delay: Math.random() * 0.08, // tiny stagger so it looks "alive"
  };
}
