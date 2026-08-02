import {
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import { db } from "./firebase";

import {
  experience as fallbackExperience,
  focusAreas as fallbackFocusAreas,
  profile as fallbackProfile,
  skillGroups as fallbackSkillGroups,
} from "../data/portfolioData";

const siteContentReference = doc(
  db,
  "siteContent",
  "portfolio",
);

function cleanText(value) {
  return typeof value === "string"
    ? value.trim()
    : "";
}

function cleanStringArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map(cleanText)
    .filter(Boolean);
}

export const defaultSiteContent = {
  profile: {
    name: fallbackProfile.name || "",
    initials:
      fallbackProfile.initials || "",
    role: fallbackProfile.role || "",
    eyebrow:
      fallbackProfile.eyebrow || "",
    tagline:
      fallbackProfile.tagline || "",
    description:
      fallbackProfile.description || "",
    about: fallbackProfile.about || "",
    location:
      fallbackProfile.location || "",
    email: fallbackProfile.email || "",
    github: fallbackProfile.github || "",
    linkedin:
      fallbackProfile.linkedin || "",
    resumeUrl:
      fallbackProfile.resumeUrl || "",
    availableForWork: Boolean(
      fallbackProfile.availableForWork,
    ),
  },

  focusAreas: fallbackFocusAreas.map(
    (item) => ({
      title: item.title || "",
      description:
        item.description || "",
      icon: item.icon || "gamepad",
    }),
  ),

  skillGroups: fallbackSkillGroups.map(
    (group) => ({
      category: group.category || "",
      description:
        group.description || "",

      skills: Array.isArray(group.skills)
        ? group.skills.map((skill) => ({
            name: skill.name || "",
            icon: skill.icon || "code",
          }))
        : [],
    }),
  ),

  experience: fallbackExperience.map(
    (item) => ({
      role: item.role || "",
      company: item.company || "",
      period: item.period || "",
      description:
        item.description || "",

      highlights: Array.isArray(
        item.highlights,
      )
        ? [...item.highlights]
        : [],
    }),
  ),
};

function normalizeProfile(value) {
  const profile = value || {};

  return {
    name:
      cleanText(profile.name) ||
      defaultSiteContent.profile.name,

    initials:
      cleanText(profile.initials) ||
      defaultSiteContent.profile.initials,

    role:
      cleanText(profile.role) ||
      defaultSiteContent.profile.role,

    eyebrow: cleanText(
      profile.eyebrow,
    ),

    tagline: cleanText(
      profile.tagline,
    ),

    description: cleanText(
      profile.description,
    ),

    about: cleanText(profile.about),

    location: cleanText(
      profile.location,
    ),

    email: cleanText(profile.email),

    github: cleanText(
      profile.github,
    ),

    linkedin: cleanText(
      profile.linkedin,
    ),

    resumeUrl: cleanText(
      profile.resumeUrl,
    ),

    availableForWork: Boolean(
      profile.availableForWork,
    ),
  };
}

function normalizeFocusAreas(value) {
  if (!Array.isArray(value)) {
    return defaultSiteContent.focusAreas;
  }

  return value
    .map((item) => ({
      title: cleanText(item?.title),

      description: cleanText(
        item?.description,
      ),

      icon:
        cleanText(item?.icon) ||
        "gamepad",
    }))
    .filter((item) => item.title);
}

function normalizeSkillGroups(value) {
  if (!Array.isArray(value)) {
    return defaultSiteContent.skillGroups;
  }

  return value
    .map((group) => ({
      category: cleanText(
        group?.category,
      ),

      description: cleanText(
        group?.description,
      ),

      skills: Array.isArray(
        group?.skills,
      )
        ? group.skills
            .map((skill) => ({
              name: cleanText(
                skill?.name,
              ),

              icon:
                cleanText(
                  skill?.icon,
                ) || "code",
            }))
            .filter(
              (skill) => skill.name,
            )
        : [],
    }))
    .filter((group) => group.category);
}

function normalizeExperience(value) {
  if (!Array.isArray(value)) {
    return defaultSiteContent.experience;
  }

  return value
    .map((item) => ({
      role: cleanText(item?.role),

      company: cleanText(
        item?.company,
      ),

      period: cleanText(
        item?.period,
      ),

      description: cleanText(
        item?.description,
      ),

      highlights: cleanStringArray(
        item?.highlights,
      ),
    }))
    .filter((item) => item.role);
}

export function normalizeSiteContent(
  value,
) {
  const content = value || {};

  return {
    profile: normalizeProfile(
      content.profile,
    ),

    focusAreas: normalizeFocusAreas(
      content.focusAreas,
    ),

    skillGroups: normalizeSkillGroups(
      content.skillGroups,
    ),

    experience: normalizeExperience(
      content.experience,
    ),
  };
}

export function subscribeToSiteContent(
  onContentChanged,
  onError,
) {
  return onSnapshot(
    siteContentReference,

    (snapshot) => {
      if (!snapshot.exists()) {
        onContentChanged(
          defaultSiteContent,
        );

        return;
      }

      onContentChanged(
        normalizeSiteContent(
          snapshot.data(),
        ),
      );
    },

    (error) => {
      console.error(
        "Unable to load site content:",
        error,
      );

      if (
        typeof onError === "function"
      ) {
        onError(error);
      }
    },
  );
}

export async function saveSiteContent(
  content,
) {
  const normalizedContent =
    normalizeSiteContent(content);

  await setDoc(
    siteContentReference,

    {
      ...normalizedContent,
      updatedAt: serverTimestamp(),
    },

    {
      merge: true,
    },
  );
}