import {
  useEffect,
  useState,
} from "react";

import {
  FiArrowLeft,
  FiBriefcase,
  FiCheckCircle,
  FiPlus,
  FiSave,
  FiTrash2,
  FiUser,
  FiXCircle,
} from "react-icons/fi";

import { Link } from "react-router-dom";

import {
  defaultSiteContent,
  saveSiteContent,
  subscribeToSiteContent,
} from "../services/siteContentService";

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </span>

      <input
        type={type}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        placeholder={placeholder}
        className="focus-ring w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-brand-400/50"
      />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange,
  rows = 5,
  placeholder = "",
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">
        {label}
      </span>

      <textarea
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        rows={rows}
        placeholder={placeholder}
        className="focus-ring w-full resize-y rounded-xl border border-white/10 bg-white/5 px-4 py-3 leading-7 text-white outline-none placeholder:text-slate-600 focus:border-brand-400/50"
      />
    </label>
  );
}

function createEditorState(content) {
  return {
    profile: {
      ...content.profile,
    },

    focusAreas:
      content.focusAreas.map(
        (item) => ({
          ...item,
        }),
      ),

    skillGroups:
      content.skillGroups.map(
        (group) => ({
          ...group,

          skills: group.skills.map(
            (skill) => ({
              ...skill,
            }),
          ),
        }),
      ),

    experience:
      content.experience.map(
        (item) => ({
          ...item,

          highlightsText:
            item.highlights.join("\n"),
        }),
      ),
  };
}

function SiteContentEditor() {
  const [content, setContent] =
    useState(
      createEditorState(
        defaultSiteContent,
      ),
    );

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [notice, setNotice] =
    useState(null);

  useEffect(() => {
    const unsubscribe =
      subscribeToSiteContent(
        (loadedContent) => {
          setContent(
            createEditorState(
              loadedContent,
            ),
          );

          setLoading(false);
        },

        () => {
          setLoading(false);

          setNotice({
            type: "error",

            message:
              "Unable to load site content.",
          });
        },
      );

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!notice) {
      return undefined;
    }

    const timeout =
      window.setTimeout(() => {
        setNotice(null);
      }, 3500);

    return () =>
      window.clearTimeout(timeout);
  }, [notice]);

  const updateProfile = (
    field,
    value,
  ) => {
    setContent((current) => ({
      ...current,

      profile: {
        ...current.profile,
        [field]: value,
      },
    }));
  };

  const updateFocusArea = (
    index,
    field,
    value,
  ) => {
    setContent((current) => ({
      ...current,

      focusAreas:
        current.focusAreas.map(
          (item, itemIndex) =>
            itemIndex === index
              ? {
                  ...item,
                  [field]: value,
                }
              : item,
        ),
    }));
  };

  const addFocusArea = () => {
    setContent((current) => ({
      ...current,

      focusAreas: [
        ...current.focusAreas,

        {
          title: "",
          description: "",
          icon: "gamepad",
        },
      ],
    }));
  };

  const removeFocusArea = (index) => {
    setContent((current) => ({
      ...current,

      focusAreas:
        current.focusAreas.filter(
          (_, itemIndex) =>
            itemIndex !== index,
        ),
    }));
  };

  const updateSkillGroup = (
    groupIndex,
    field,
    value,
  ) => {
    setContent((current) => ({
      ...current,

      skillGroups:
        current.skillGroups.map(
          (group, index) =>
            index === groupIndex
              ? {
                  ...group,
                  [field]: value,
                }
              : group,
        ),
    }));
  };

  const addSkillGroup = () => {
    setContent((current) => ({
      ...current,

      skillGroups: [
        ...current.skillGroups,

        {
          category: "",
          description: "",
          skills: [],
        },
      ],
    }));
  };

  const removeSkillGroup = (
    groupIndex,
  ) => {
    setContent((current) => ({
      ...current,

      skillGroups:
        current.skillGroups.filter(
          (_, index) =>
            index !== groupIndex,
        ),
    }));
  };

  const updateSkill = (
    groupIndex,
    skillIndex,
    field,
    value,
  ) => {
    setContent((current) => ({
      ...current,

      skillGroups:
        current.skillGroups.map(
          (group, index) => {
            if (
              index !== groupIndex
            ) {
              return group;
            }

            return {
              ...group,

              skills: group.skills.map(
                (skill, indexValue) =>
                  indexValue ===
                  skillIndex
                    ? {
                        ...skill,

                        [field]:
                          value,
                      }
                    : skill,
              ),
            };
          },
        ),
    }));
  };

  const addSkill = (groupIndex) => {
    setContent((current) => ({
      ...current,

      skillGroups:
        current.skillGroups.map(
          (group, index) =>
            index === groupIndex
              ? {
                  ...group,

                  skills: [
                    ...group.skills,

                    {
                      name: "",
                      icon: "code",
                    },
                  ],
                }
              : group,
        ),
    }));
  };

  const removeSkill = (
    groupIndex,
    skillIndex,
  ) => {
    setContent((current) => ({
      ...current,

      skillGroups:
        current.skillGroups.map(
          (group, index) =>
            index === groupIndex
              ? {
                  ...group,

                  skills:
                    group.skills.filter(
                      (
                        _,
                        indexValue,
                      ) =>
                        indexValue !==
                        skillIndex,
                    ),
                }
              : group,
        ),
    }));
  };

  const updateExperience = (
    index,
    field,
    value,
  ) => {
    setContent((current) => ({
      ...current,

      experience:
        current.experience.map(
          (item, itemIndex) =>
            itemIndex === index
              ? {
                  ...item,
                  [field]: value,
                }
              : item,
        ),
    }));
  };

  const addExperience = () => {
    setContent((current) => ({
      ...current,

      experience: [
        ...current.experience,

        {
          role: "",
          company: "",
          period: "",
          description: "",
          highlightsText: "",
        },
      ],
    }));
  };

  const removeExperience = (
    index,
  ) => {
    setContent((current) => ({
      ...current,

      experience:
        current.experience.filter(
          (_, itemIndex) =>
            itemIndex !== index,
        ),
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      const payload = {
        profile: {
          ...content.profile,
        },

        focusAreas:
          content.focusAreas,

        skillGroups:
          content.skillGroups,

        experience:
          content.experience.map(
            ({
              highlightsText,
              ...item
            }) => ({
              ...item,

              highlights:
                highlightsText
                  .split("\n")
                  .map((line) =>
                    line.trim(),
                  )
                  .filter(Boolean),
            }),
          ),
      };

      await saveSiteContent(
        payload,
      );

      setNotice({
        type: "success",

        message:
          "Portfolio content saved successfully.",
      });
    } catch (error) {
      console.error(
        "Content save failed:",
        error,
      );

      setNotice({
        type: "error",

        message:
          error?.code ===
          "permission-denied"
            ? "Firestore denied this update. Check your admin UID and rules."
            : "Unable to save portfolio content.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-950">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/10 border-t-brand-400" />

          <p className="mt-4 text-sm text-slate-400">
            Loading portfolio content...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-950 text-slate-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-900/90 backdrop-blur-xl">
        <div className="container-shell flex min-h-20 flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
              Portfolio CMS
            </p>

            <h1 className="mt-1 font-display text-xl font-semibold text-white">
              Site Content
            </h1>
          </div>

          <div className="flex gap-3">
            <Link
              to="/admin"
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-300"
            >
              <FiArrowLeft />

              Projects
            </Link>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-5 py-2.5 font-semibold text-ink-950 disabled:opacity-50"
            >
              {saving ? (
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-ink-950/25 border-t-ink-950" />
              ) : (
                <FiSave />
              )}

              {saving
                ? "Saving..."
                : "Save Content"}
            </button>
          </div>
        </div>
      </header>

      <main className="container-shell space-y-8 py-8">
        {notice && (
          <div
            className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
              notice.type === "success"
                ? "border-emerald-400/20 bg-emerald-400/[0.07] text-emerald-200"
                : "border-red-400/20 bg-red-400/[0.07] text-red-200"
            }`}
          >
            {notice.type ===
            "success" ? (
              <FiCheckCircle className="mt-0.5 shrink-0 text-lg" />
            ) : (
              <FiXCircle className="mt-0.5 shrink-0 text-lg" />
            )}

            {notice.message}
          </div>
        )}

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="mb-7 flex items-center gap-3 border-b border-white/10 pb-5">
            <FiUser className="text-xl text-brand-300" />

            <h2 className="font-display text-2xl font-semibold text-white">
              Profile & Contact
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="Full name"
              value={content.profile.name}
              onChange={(value) =>
                updateProfile(
                  "name",
                  value,
                )
              }
            />

            <Field
              label="Initials"
              value={
                content.profile.initials
              }
              onChange={(value) =>
                updateProfile(
                  "initials",
                  value,
                )
              }
              placeholder="MA"
            />

            <Field
              label="Professional role"
              value={content.profile.role}
              onChange={(value) =>
                updateProfile(
                  "role",
                  value,
                )
              }
            />

            <Field
              label="Hero eyebrow"
              value={
                content.profile.eyebrow
              }
              onChange={(value) =>
                updateProfile(
                  "eyebrow",
                  value,
                )
              }
            />

            <div className="md:col-span-2">
              <TextArea
                label="Hero tagline"
                value={
                  content.profile.tagline
                }
                onChange={(value) =>
                  updateProfile(
                    "tagline",
                    value,
                  )
                }
                rows={3}
              />
            </div>

            <div className="md:col-span-2">
              <TextArea
                label="Short description"
                value={
                  content.profile
                    .description
                }
                onChange={(value) =>
                  updateProfile(
                    "description",
                    value,
                  )
                }
              />
            </div>

            <div className="md:col-span-2">
              <TextArea
                label="About text"
                value={
                  content.profile.about
                }
                onChange={(value) =>
                  updateProfile(
                    "about",
                    value,
                  )
                }
                rows={8}
              />
            </div>

            <Field
              label="Location"
              value={
                content.profile.location
              }
              onChange={(value) =>
                updateProfile(
                  "location",
                  value,
                )
              }
            />

            <Field
              label="Email"
              type="email"
              value={content.profile.email}
              onChange={(value) =>
                updateProfile(
                  "email",
                  value,
                )
              }
            />

            <Field
              label="GitHub URL"
              type="url"
              value={
                content.profile.github
              }
              onChange={(value) =>
                updateProfile(
                  "github",
                  value,
                )
              }
            />

            <Field
              label="LinkedIn URL"
              type="url"
              value={
                content.profile.linkedin
              }
              onChange={(value) =>
                updateProfile(
                  "linkedin",
                  value,
                )
              }
            />

            <div className="md:col-span-2">
              <Field
                label="Resume URL"
                type="url"
                value={
                  content.profile.resumeUrl
                }
                onChange={(value) =>
                  updateProfile(
                    "resumeUrl",
                    value,
                  )
                }
                placeholder="/resume.pdf or https://..."
              />
            </div>
          </div>

          <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4">
            <input
              type="checkbox"
              checked={
                content.profile
                  .availableForWork
              }
              onChange={(event) =>
                updateProfile(
                  "availableForWork",
                  event.target.checked,
                )
              }
              className="mt-1 h-4 w-4 accent-cyan-400"
            />

            <span>
              <span className="block font-medium text-white">
                Available for opportunities
              </span>

              <span className="mt-1 block text-sm text-slate-500">
                Show availability status in
                the portfolio hero section.
              </span>
            </span>
          </label>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <h2 className="font-display text-2xl font-semibold text-white">
              Focus Areas
            </h2>

            <button
              type="button"
              onClick={addFocusArea}
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-brand-400/25 bg-brand-400/[0.07] px-4 py-2 text-sm font-semibold text-brand-300"
            >
              <FiPlus />
              Add
            </button>
          </div>

          <div className="space-y-5">
            {content.focusAreas.map(
              (item, index) => (
                <article
                  key={index}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                >
                  <div className="grid gap-4 md:grid-cols-[1fr_180px_auto]">
                    <Field
                      label="Title"
                      value={item.title}
                      onChange={(value) =>
                        updateFocusArea(
                          index,
                          "title",
                          value,
                        )
                      }
                    />

                    <Field
                      label="Icon key"
                      value={item.icon}
                      onChange={(value) =>
                        updateFocusArea(
                          index,
                          "icon",
                          value,
                        )
                      }
                    />

                    <button
                      type="button"
                      onClick={() =>
                        removeFocusArea(
                          index,
                        )
                      }
                      className="focus-ring mt-7 grid h-11 w-11 place-items-center rounded-xl border border-red-400/20 bg-red-400/[0.06] text-red-300"
                    >
                      <FiTrash2 />
                    </button>
                  </div>

                  <div className="mt-4">
                    <TextArea
                      label="Description"
                      value={
                        item.description
                      }
                      onChange={(value) =>
                        updateFocusArea(
                          index,
                          "description",
                          value,
                        )
                      }
                      rows={3}
                    />
                  </div>
                </article>
              ),
            )}
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <h2 className="font-display text-2xl font-semibold text-white">
              Skill Groups
            </h2>

            <button
              type="button"
              onClick={addSkillGroup}
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-brand-400/25 bg-brand-400/[0.07] px-4 py-2 text-sm font-semibold text-brand-300"
            >
              <FiPlus />
              Add Group
            </button>
          </div>

          <div className="space-y-6">
            {content.skillGroups.map(
              (group, groupIndex) => (
                <article
                  key={groupIndex}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="grid flex-1 gap-4 md:grid-cols-2">
                      <Field
                        label="Group name"
                        value={
                          group.category
                        }
                        onChange={(value) =>
                          updateSkillGroup(
                            groupIndex,
                            "category",
                            value,
                          )
                        }
                      />

                      <Field
                        label="Description"
                        value={
                          group.description
                        }
                        onChange={(value) =>
                          updateSkillGroup(
                            groupIndex,
                            "description",
                            value,
                          )
                        }
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeSkillGroup(
                          groupIndex,
                        )
                      }
                      className="focus-ring mt-7 grid h-11 w-11 place-items-center rounded-xl border border-red-400/20 bg-red-400/[0.06] text-red-300"
                    >
                      <FiTrash2 />
                    </button>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {group.skills.map(
                      (
                        skill,
                        skillIndex,
                      ) => (
                        <div
                          key={skillIndex}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <Field
                            label="Skill"
                            value={
                              skill.name
                            }
                            onChange={(
                              value,
                            ) =>
                              updateSkill(
                                groupIndex,
                                skillIndex,
                                "name",
                                value,
                              )
                            }
                          />

                          <div className="mt-3">
                            <Field
                              label="Icon key"
                              value={
                                skill.icon
                              }
                              onChange={(
                                value,
                              ) =>
                                updateSkill(
                                  groupIndex,
                                  skillIndex,
                                  "icon",
                                  value,
                                )
                              }
                            />
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              removeSkill(
                                groupIndex,
                                skillIndex,
                              )
                            }
                            className="mt-3 inline-flex items-center gap-2 text-sm text-red-300"
                          >
                            <FiTrash2 />
                            Remove
                          </button>
                        </div>
                      ),
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      addSkill(groupIndex)
                    }
                    className="focus-ring mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-300"
                  >
                    <FiPlus />
                    Add Skill
                  </button>
                </article>
              ),
            )}
          </div>
        </section>

        <section className="glass-panel rounded-3xl p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <FiBriefcase className="text-brand-300" />

              <h2 className="font-display text-2xl font-semibold text-white">
                Experience
              </h2>
            </div>

            <button
              type="button"
              onClick={addExperience}
              className="focus-ring inline-flex items-center gap-2 rounded-xl border border-brand-400/25 bg-brand-400/[0.07] px-4 py-2 text-sm font-semibold text-brand-300"
            >
              <FiPlus />
              Add
            </button>
          </div>

          <div className="space-y-6">
            {content.experience.map(
              (item, index) => (
                <article
                  key={index}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                >
                  <div className="grid gap-4 md:grid-cols-2">
                    <Field
                      label="Role"
                      value={item.role}
                      onChange={(value) =>
                        updateExperience(
                          index,
                          "role",
                          value,
                        )
                      }
                    />

                    <Field
                      label="Company"
                      value={item.company}
                      onChange={(value) =>
                        updateExperience(
                          index,
                          "company",
                          value,
                        )
                      }
                    />

                    <Field
                      label="Period"
                      value={item.period}
                      onChange={(value) =>
                        updateExperience(
                          index,
                          "period",
                          value,
                        )
                      }
                      placeholder="2024 — Present"
                    />

                    <div className="flex items-end">
                      <button
                        type="button"
                        onClick={() =>
                          removeExperience(
                            index,
                          )
                        }
                        className="focus-ring inline-flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/[0.06] px-4 py-3 text-sm font-semibold text-red-300"
                      >
                        <FiTrash2 />
                        Remove
                      </button>
                    </div>

                    <div className="md:col-span-2">
                      <TextArea
                        label="Description"
                        value={
                          item.description
                        }
                        onChange={(value) =>
                          updateExperience(
                            index,
                            "description",
                            value,
                          )
                        }
                        rows={4}
                      />
                    </div>

                    <div className="md:col-span-2">
                      <TextArea
                        label="Highlights"
                        value={
                          item.highlightsText
                        }
                        onChange={(value) =>
                          updateExperience(
                            index,
                            "highlightsText",
                            value,
                          )
                        }
                        rows={6}
                        placeholder={`One highlight per line\nBuilt reusable gameplay systems\nOptimized mobile performance`}
                      />
                    </div>
                  </div>
                </article>
              ),
            )}
          </div>
        </section>

        <div className="flex justify-end">
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-accent-500 px-7 py-3.5 font-semibold text-ink-950 disabled:opacity-50"
          >
            <FiSave />

            Save All Content
          </button>
        </div>
      </main>
    </div>
  );
}

export default SiteContentEditor;