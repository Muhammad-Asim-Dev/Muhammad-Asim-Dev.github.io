import { motion } from "framer-motion";

import {
  FiBriefcase,
  FiCheck,
} from "react-icons/fi";

import useSiteContent from "../hooks/useSiteContent";

import SectionTitle from "./SectionTitle";

function Experience() {
  const { experience } =
    useSiteContent();

  return (
    <section
      id="experience"
      className="border-y border-white/5 bg-white/[0.015] py-24"
    >
      <div className="container-shell">
        <SectionTitle
          eyebrow="Experience"
          title="A timeline of development work and technical responsibilities."
          description="My professional experience, development work, and technical responsibilities."
        />

        <div className="relative space-y-7 before:absolute before:bottom-5 before:left-5 before:top-5 before:w-px before:bg-gradient-to-b before:from-brand-400 before:via-accent-500 before:to-transparent sm:before:left-6">
          {experience.map(
            (
              experienceItem,
              index,
            ) => (
              <motion.article
                key={`${experienceItem.role}-${index}`}
                initial={{
                  opacity: 0,
                  x: -24,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.2,
                }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="relative pl-14 sm:pl-16"
              >
                <div className="absolute left-0 top-7 grid h-10 w-10 place-items-center rounded-full border border-brand-400/35 bg-ink-950 text-brand-300 sm:h-12 sm:w-12">
                  <FiBriefcase />
                </div>

                <div className="glass-panel rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {
                          experienceItem.role
                        }
                      </h3>

                      <p className="mt-2 font-medium text-accent-300">
                        {
                          experienceItem.company
                        }
                      </p>
                    </div>

                    {experienceItem.period && (
                      <span className="w-fit rounded-full border border-brand-400/25 bg-brand-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
                        {
                          experienceItem.period
                        }
                      </span>
                    )}
                  </div>

                  {experienceItem.description && (
                    <p className="mt-5 leading-7 text-slate-400">
                      {
                        experienceItem.description
                      }
                    </p>
                  )}

                  {Array.isArray(
                    experienceItem.highlights,
                  ) &&
                    experienceItem
                      .highlights.length >
                      0 && (
                      <ul className="mt-6 grid gap-3 md:grid-cols-2">
                        {experienceItem.highlights.map(
                          (
                            highlight,
                            highlightIndex,
                          ) => (
                            <li
                              key={`${highlight}-${highlightIndex}`}
                              className="flex gap-3 text-sm leading-6 text-slate-300"
                            >
                              <FiCheck className="mt-1 shrink-0 text-brand-300" />

                              <span>
                                {
                                  highlight
                                }
                              </span>
                            </li>
                          ),
                        )}
                      </ul>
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

export default Experience;