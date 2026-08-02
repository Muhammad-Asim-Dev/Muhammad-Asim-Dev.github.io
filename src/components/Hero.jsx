import { motion } from "framer-motion";

import {
  FiDownload,
  FiGithub,
  FiLinkedin,
} from "react-icons/fi";

// import { profile } from "../data/portfolioData";
import useSiteContent from "../hooks/useSiteContent";

const containerAnimation = {
  hidden: {},

  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemAnimation = {
  hidden: {
    opacity: 0,
    y: 22,
  },

  visible: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function Hero() {
        const { profile } =
  useSiteContent();

  const avatarUrl =
  profile.avatar?.url || "";

const resumeLink =
  profile.resumeFile?.url ||
  profile.resumeUrl ||
  "";

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center pb-16 pt-28"
    >
      <div className="container-shell">
        <motion.div
          variants={containerAnimation}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          <motion.div
            variants={itemAnimation}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-400/25 bg-brand-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-300"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_16px_rgba(52,211,153,0.8)]" />

            {profile.availableForWork
              ? "Available for opportunities"
              : "Unity development portfolio"}
          </motion.div>

          <motion.p
            variants={itemAnimation}
            className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.2em] text-slate-400 sm:text-base"
          >
            {profile.eyebrow}
          </motion.p>

          <motion.h1
            variants={itemAnimation}
            className="text-balance font-display text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-8xl"
          >
            {profile.name}

            <span className="gradient-text mt-3 block">
              {profile.role}
            </span>
          </motion.h1>

          <motion.p
            variants={itemAnimation}
            className="text-balance mt-7 max-w-3xl text-lg leading-8 text-slate-300 sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p
            variants={itemAnimation}
            className="mt-5 max-w-2xl text-base leading-7 text-slate-400"
          >
            {profile.description}
          </motion.p>

          <motion.div
            variants={itemAnimation}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-6 py-3.5 font-semibold text-ink-950 shadow-[0_14px_45px_rgba(34,211,238,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_55px_rgba(139,92,246,0.24)]"
            >
              <FiGithub />

              View GitHub
            </a>

{resumeLink && (
  <a
    href={resumeLink}
    target="_blank"
    rel="noreferrer"
    className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-white/10"
  >
    <FiDownload />

    View Resume
  </a>
)}
            {/* <a
              href={profile.resumeUrl}
              download
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white transition hover:-translate-y-0.5 hover:border-brand-400/40 hover:bg-white/10"
            >
              <FiDownload />

              Download Resume
            </a> */}
          </motion.div>

          <motion.div
            variants={itemAnimation}
            className="mt-8 flex items-center gap-3"
          >
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="focus-ring grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-xl text-slate-300 transition hover:border-brand-400/40 hover:text-brand-300"
            >
              <FiGithub />
            </a>

            {profile.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="focus-ring grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-xl text-slate-300 transition hover:border-brand-400/40 hover:text-brand-300"
              >
                <FiLinkedin />
              </a>
            )}

            <span className="ml-2 text-sm text-slate-500">
              {profile.location}
            </span>
          </motion.div>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute bottom-10 right-[8%] hidden h-72 w-72 lg:block"
        aria-hidden="true"
      >
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 28,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 rounded-[4rem] border border-brand-400/20"
        />

        <motion.div
          animate={{
            rotate: -360,
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-8 rounded-[3rem] border border-accent-400/20"
        />

<div className="glass-panel absolute inset-16 grid place-items-center overflow-hidden rounded-[2.5rem]">
  {avatarUrl ? (
    <img
      src={avatarUrl}
      alt={profile.name}
      className="h-full w-full object-cover"
    />
  ) : (
    <span className="gradient-text font-display text-5xl font-bold">
      {profile.initials}
    </span>
  )}
</div>
      </div>
    </section>
  );
}

export default Hero;