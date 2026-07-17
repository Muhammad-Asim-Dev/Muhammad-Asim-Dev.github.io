import { motion } from "framer-motion";

function SectionTitle({
  eyebrow,
  title,
  description,
  centered = false,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 24,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className={`mb-12 max-w-3xl ${
        centered
          ? "mx-auto text-center"
          : ""
      }`}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-brand-300">
        {eyebrow}
      </p>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-7 text-slate-400 sm:text-lg">
          {description}
        </p>
      )}
    </motion.div>
  );
}

export default SectionTitle;