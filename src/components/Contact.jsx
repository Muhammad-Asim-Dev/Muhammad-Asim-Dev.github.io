import { motion } from "framer-motion";

import { useState } from "react";

import {
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

// import { profile } from "../data/portfolioData";

import useSiteContent from "../hooks/useSiteContent";

import SectionTitle from "./SectionTitle";

function Contact() {

      const { profile } =
  useSiteContent();

  const [copied, setCopied] =
    useState(false);

  const hasRealEmail =
    profile.email !==
    "your-email@example.com";

  const copyEmail = async () => {
    if (!hasRealEmail) {
      return;
    }

    try {
      await navigator.clipboard.writeText(
        profile.email,
      );

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      window.location.href =
        `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="py-24"
    >
      <div className="container-shell">
        <SectionTitle
          eyebrow="Contact"
          title="Let us discuss a Unity role, game project, or gameplay system."
          description="For Unity development opportunities, project discussions, or product support, use the contact options below."
        />

        <motion.div
          initial={{
            opacity: 0,
            y: 28,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.6,
          }}
          className="glass-panel overflow-hidden rounded-3xl"
        >
          <div className="grid lg:grid-cols-[1.2fr_0.8fr]">
            <div className="p-7 sm:p-10">
              <h3 className="font-display text-2xl font-semibold text-white">
                Start a conversation
              </h3>

              <p className="mt-4 max-w-2xl text-base leading-8 text-slate-300">
                For job opportunities,
                freelance projects, or Unity
                development discussions,
                contact me by email or through
                one of my professional
                profiles.
              </p>

              {!hasRealEmail && (
                <div className="mt-6 rounded-2xl border border-amber-400/20 bg-amber-400/[0.06] p-4 text-sm leading-6 text-amber-200">
                  Replace
                  your-email@example.com
                  inside portfolioData.js with
                  your real email address.
                </div>
              )}

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={
                    hasRealEmail
                      ? `mailto:${profile.email}`
                      : "#contact"
                  }
                  onClick={(event) => {
                    if (!hasRealEmail) {
                      event.preventDefault();
                    }
                  }}
                  className={`focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-3 font-semibold ${
                    hasRealEmail
                      ? "bg-gradient-to-r from-brand-400 to-accent-500 text-ink-950"
                      : "cursor-not-allowed bg-slate-700 text-slate-400"
                  }`}
                >
                  <FiMail />

                  Send Email
                </a>

                <button
                  type="button"
                  disabled={!hasRealEmail}
                  onClick={copyEmail}
                  className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition enabled:hover:border-brand-400/35 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {copied ? (
                    <FiCheck />
                  ) : (
                    <FiCopy />
                  )}

                  {copied
                    ? "Copied"
                    : "Copy Email"}
                </button>
              </div>

              <p className="mt-5 break-all text-sm text-slate-500">
                {profile.email}
              </p>
            </div>

            <div className="border-t border-white/10 bg-white/[0.025] p-7 sm:p-10 lg:border-l lg:border-t-0">
              <h3 className="font-display text-xl font-semibold text-white">
                Professional Profiles
              </h3>

              <div className="mt-5 space-y-3">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="focus-ring flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300"
                >
                  <FiGithub className="text-xl" />

                  GitHub
                </a>

                {profile.linkedin ? (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-slate-300 transition hover:border-brand-400/30 hover:text-brand-300"
                  >
                    <FiLinkedin className="text-xl" />

                    LinkedIn
                  </a>
                ) : (
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-slate-600">
                    <FiLinkedin className="text-xl" />

                    Add LinkedIn Link
                  </div>
                )}

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.025] px-4 py-3 text-slate-400">
                  <FiMapPin className="text-xl text-brand-300" />

                  {profile.location}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;