import { motion } from "framer-motion";

import {
  FiCloud,
  FiServer,
  FiSmartphone,
  FiTarget,
} from "react-icons/fi";

// import {
//   focusAreas,
//   profile,
// } from "../data/portfolioData";
import useSiteContent from "../hooks/useSiteContent";

import SectionTitle from "./SectionTitle";



const focusIcons = {
  gamepad: FiTarget,
  mobile: FiSmartphone,
  cloud: FiCloud,
  server: FiServer,
};

function About() {
    const {
    profile,
    focusAreas,
  } = useSiteContent();

  const avatarUrl =
  profile.avatar?.url || "";

  return (
    <section
      id="about"
      className="border-y border-white/5 bg-white/[0.015] py-24"
    >
      
      <div className="container-shell">
        <SectionTitle
          eyebrow="About Me"
          title="Building practical game systems with a focus on quality and performance."
          description={profile.description}
        />

        <div className="grid gap-8 lg:grid-cols-[1.05fr_1fr]">
          <motion.article
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.25,
            }}
            transition={{
              duration: 0.65,
              ease: "easeOut",
            }}
            className="glass-panel rounded-3xl p-6 sm:p-8"
          >
            <div className="mb-6 flex items-center gap-4">
     <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border border-brand-400/30 bg-brand-400/10 font-display text-lg font-bold text-brand-300">
  {avatarUrl ? (
    <img
      src={avatarUrl}
      alt={profile.name}
      className="h-full w-full object-cover"
    />
  ) : (
    profile.initials
  )}
</div>

              <div>
                <h3 className="font-display text-xl font-semibold text-white">
                  {profile.name}
                </h3>

                <p className="mt-1 text-sm text-brand-300">
                  {profile.role}
                </p>
              </div>
            </div>

            <p className="text-base leading-8 text-slate-300 sm:text-lg">
              {profile.about}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Clean Architecture",
                "Reusable Systems",
                "Mobile Performance",
                "Gameplay Programming",
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-sm text-slate-500">
                Location
              </p>

              <p className="mt-1 font-medium text-slate-200">
                {profile.location}
              </p>
            </div>
          </motion.article>
          

          <div className="grid gap-4 sm:grid-cols-2">
            {focusAreas.map(
              (focusArea, index) => {
                const Icon =
                  focusIcons[
                    focusArea.icon
                  ] || FiTarget;

                return (
                  <motion.article
                    key={focusArea.title}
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
                      amount: 0.25,
                    }}
                    transition={{
                      duration: 0.55,
                      delay: index * 0.08,
                      ease: "easeOut",
                    }}
                    className="glass-panel rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-brand-400/30"
                  >
                    <div className="grid h-12 w-12 place-items-center rounded-xl border border-brand-400/25 bg-brand-400/10 text-xl text-brand-300">
                      <Icon />
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {focusArea.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {
                        focusArea.description
                      }
                    </p>
                  </motion.article>
                );
              },
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;