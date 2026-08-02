import { motion } from "framer-motion";

import {
  FiActivity,
  FiBarChart2,
  FiBell,
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGithub,
  FiLayers,
  FiPackage,
  FiServer,
  FiZap,
} from "react-icons/fi";

import {
  SiAndroid,
  SiFirebase,
  SiGit,
  SiUnity,
} from "react-icons/si";

// import { skillGroups } from "../data/portfolioData";

import useSiteContent from "../hooks/useSiteContent";

import SectionTitle from "./SectionTitle";

const skillIcons = {
  unity: SiUnity,
  code: FiCode,
  git: SiGit,
  github: FiGithub,
  package: FiPackage,
  layers: FiLayers,
  animation: FiZap,
  activity: FiActivity,
  firebase: SiFirebase,
  cloud: FiCloud,
  database: FiDatabase,
  bell: FiBell,
  android: SiAndroid,
  cpu: FiCpu,
  server: FiServer,
  analytics: FiBarChart2,
};

function Skills() {

  const { skillGroups } =
  useSiteContent();

  return (
    <section
      id="skills"
      className="py-24"
    >
      <div className="container-shell">
        <SectionTitle
          eyebrow="Technical Skills"
          title="Technologies used to build complete Unity game experiences."
          description="These skills are organized by development area instead of using percentage bars."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map(
            (skillGroup, groupIndex) => (
              <motion.article
                key={skillGroup.category}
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
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.55,
                  delay: groupIndex * 0.08,
                  ease: "easeOut",
                }}
                className="glass-panel rounded-3xl p-6"
              >
                <div className="border-b border-white/10 pb-5">
                  <h3 className="font-display text-xl font-semibold text-white">
                    {
                      skillGroup.category
                    }
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {
                      skillGroup.description
                    }
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4">
                  {skillGroup.skills.map(
                    (skill) => {
                      const Icon =
                        skillIcons[
                          skill.icon
                        ] || FiCode;

                      return (
                        <div
                          key={skill.name}
                          className="group rounded-2xl border border-white/[0.08] bg-white/[0.035] p-4 transition duration-300 hover:-translate-y-1 hover:border-brand-400/30 hover:bg-brand-400/[0.06]"
                        >
                          <Icon className="text-2xl text-brand-300 transition duration-300 group-hover:text-accent-300" />

                          <p className="mt-3 text-sm font-semibold leading-5 text-slate-200">
                            {
                              skill.name
                            }
                          </p>
                        </div>
                      );
                    },
                  )}
                </div>
              </motion.article>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export default Skills;