import {
  doc,
  getDoc,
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
    .map((item) => cleanText(item))
    .filter(Boolean);
}

function normalizeMediaAsset(asset) {
  if (!asset) {
    return null;
  }

  if (typeof asset === "string") {
    const url = cleanText(asset);

    if (!url) {
      return null;
    }

    return {
      url,
      publicId: "",
      width: null,
      height: null,
      format: "",
      bytes: 0,
      originalName: "",
      resourceType: "",
    };
  }

  const url = cleanText(asset.url);

  if (!url) {
    return null;
  }

  const width = Number(asset.width);
  const height = Number(asset.height);
  const bytes = Number(asset.bytes);

  return {
    url,

    publicId: cleanText(
      asset.publicId,
    ),

    width: Number.isFinite(width)
      ? width
      : null,

    height: Number.isFinite(height)
      ? height
      : null,

    format: cleanText(
      asset.format,
    ),

    bytes: Number.isFinite(bytes)
      ? bytes
      : 0,

    originalName: cleanText(
      asset.originalName,
    ),

    resourceType: cleanText(
      asset.resourceType,
    ),
  };
}

function createFallbackFocusAreas() {
  if (!Array.isArray(fallbackFocusAreas)) {
    return [];
  }

  return fallbackFocusAreas.map(
    (item) => ({
      title: cleanText(item?.title),

      description: cleanText(
        item?.description,
      ),

      icon:
        cleanText(item?.icon) ||
        "gamepad",
    }),
  );
}

function createFallbackSkillGroups() {
  if (!Array.isArray(fallbackSkillGroups)) {
    return [];
  }

  return fallbackSkillGroups.map(
    (group) => ({
      category: cleanText(
        group?.category,
      ),

      description: cleanText(
        group?.description,
      ),

      skills: Array.isArray(
        group?.skills,
      )
        ? group.skills.map(
            (skill) => ({
              name: cleanText(
                skill?.name,
              ),

              icon:
                cleanText(
                  skill?.icon,
                ) || "code",
            }),
          )
        : [],
    }),
  );
}

function createFallbackExperience() {
  if (!Array.isArray(fallbackExperience)) {
    return [];
  }

  return fallbackExperience.map(
    (item) => ({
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
    }),
  );
}

export const defaultSiteContent = {
  profile: {
    name:
      cleanText(fallbackProfile?.name) ||
      "Muhammad Asim",

    initials:
      cleanText(
        fallbackProfile?.initials,
      ) || "MA",

    role:
      cleanText(fallbackProfile?.role) ||
      "Unity Game Developer",

    eyebrow: cleanText(
      fallbackProfile?.eyebrow,
    ),

    tagline: cleanText(
      fallbackProfile?.tagline,
    ),

    description: cleanText(
      fallbackProfile?.description,
    ),

    about: cleanText(
      fallbackProfile?.about,
    ),

    location: cleanText(
      fallbackProfile?.location,
    ),

    email: cleanText(
      fallbackProfile?.email,
    ),

    github: cleanText(
      fallbackProfile?.github,
    ),

    linkedin: cleanText(
      fallbackProfile?.linkedin,
    ),

    resumeUrl: cleanText(
      fallbackProfile?.resumeUrl,
    ),

    availableForWork: Boolean(
      fallbackProfile?.availableForWork,
    ),

    avatar: null,
    resumeFile: null,
  },

  focusAreas:
    createFallbackFocusAreas(),

  skillGroups:
    createFallbackSkillGroups(),

  experience:
    createFallbackExperience(),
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

    about: cleanText(
      profile.about,
    ),

    location: cleanText(
      profile.location,
    ),

    email: cleanText(
      profile.email,
    ),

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

    avatar: normalizeMediaAsset(
      profile.avatar,
    ),

    resumeFile: normalizeMediaAsset(
      profile.resumeFile,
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

export async function getSiteContent() {
  const snapshot = await getDoc(
    siteContentReference,
  );

  if (!snapshot.exists()) {
    return normalizeSiteContent(
      defaultSiteContent,
    );
  }

  return normalizeSiteContent(
    snapshot.data(),
  );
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
          normalizeSiteContent(
            defaultSiteContent,
          ),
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
        "Unable to subscribe to site content:",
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