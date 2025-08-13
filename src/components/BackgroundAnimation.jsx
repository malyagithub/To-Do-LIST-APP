import { motion } from "framer-motion";

const icons = [
  { src: "/pen.svg", alt: "Pen" },
  { src: "/pencil.svg", alt: "Pencil" },
];

export default function BackgroundAnimation() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {icons.map((icon, index) => (
        <motion.img
          key={index}
          src={icon.src}
          alt={icon.alt}
          className="absolute w-12 h-12 opacity-40"
          initial={{ x: -100, y: Math.random() * window.innerHeight }}
          animate={{
            x: window.innerWidth + 100,
            y: Math.random() * window.innerHeight,
            rotate: 360,
          }}
          transition={{
            duration: 10 + Math.random() * 5,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            top: `${Math.random() * 80}vh`,
          }}
        />
      ))}
    </div>
  );
}
