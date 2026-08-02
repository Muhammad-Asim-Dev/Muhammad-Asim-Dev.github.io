import {
  collection,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  writeBatch,
} from "firebase/firestore";

import { db } from "./firebase";

import {
  experience,
  focusAreas,
  navigation,
  profile,
  projects,
  skillGroups,
} from "../data/portfolioData";

const SITE_CONTENT_PATH = [
  "siteContent",
  "portfolio",
];

function cleanText(value) {
  return typeof value === "string"
    ? value.trim()
    : "";
}

function normalizeWebUrl(value) {
  const url = cleanText(value);

  if (!url) {
    return "";
  }

  if (
    url.startsWith("/") ||
    /^https?:\/\//i.test(url)
  ) {
    return url;
  }

  if (url.startsWith("www.")) {
    return `https://${url}`;
  }

  return url;
}

function normalizeSearchText(value) {
  return cleanText(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function createDocumentId(
  project,
  index,
) {
  const source =
    cleanText(project.slug) ||
    cleanText(project.title) ||
    `project-${index + 1}`;

  const documentId = source
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return (
    documentId ||
    `project-${index + 1}`
  );
}

function normalizeStringArray(value) {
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
      resourceType: "image",
    };
  }

  const url = cleanText(asset.url);

  if (!url) {
    return null;
  }

  const width = Number(asset.width);
  const height = Number(
    asset.height,
  );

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

    resourceType:
      cleanText(
        asset.resourceType,
      ) || "image",
  };
}

function normalizeScreenshots(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map(normalizeMediaAsset)
    .filter(Boolean);
}

function createProfilePayload() {
  return {
    name: cleanText(profile.name),

    initials: cleanText(
      profile.initials,
    ),

    role: cleanText(profile.role),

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

    github: normalizeWebUrl(
      profile.github,
    ),

    linkedin: normalizeWebUrl(
      profile.linkedin,
    ),

    email: cleanText(
      profile.email,
    ),

    location: cleanText(
      profile.location,
    ),

    resumeUrl: normalizeWebUrl(
      profile.resumeUrl,
    ),

    availableForWork: Boolean(
      profile.availableForWork,
    ),
  };
}

function createNavigationPayload() {
  if (!Array.isArray(navigation)) {
    return [];
  }

  return navigation
    .map((item) => ({
      label: cleanText(item.label),
      href: cleanText(item.href),
    }))
    .filter(
      (item) =>
        item.label && item.href,
    );
}

function createFocusAreasPayload() {
  if (!Array.isArray(focusAreas)) {
    return [];
  }

  return focusAreas
    .map((item) => ({
      title: cleanText(item.title),

      description: cleanText(
        item.description,
      ),

      icon:
        cleanText(item.icon) ||
        "gamepad",
    }))
    .filter((item) => item.title);
}

function createSkillGroupsPayload() {
  if (!Array.isArray(skillGroups)) {
    return [];
  }

  return skillGroups
    .map((group) => ({
      category: cleanText(
        group.category,
      ),

      description: cleanText(
        group.description,
      ),

      skills: Array.isArray(
        group.skills,
      )
        ? group.skills
            .map((skill) => ({
              name: cleanText(
                skill.name,
              ),

              icon:
                cleanText(
                  skill.icon,
                ) || "code",
            }))
            .filter(
              (skill) => skill.name,
            )
        : [],
    }))
    .filter(
      (group) => group.category,
    );
}

function createExperiencePayload() {
  if (!Array.isArray(experience)) {
    return [];
  }

  return experience
    .map((item) => ({
      period: cleanText(
        item.period,
      ),

      role: cleanText(item.role),

      company: cleanText(
        item.company,
      ),

      description: cleanText(
        item.description,
      ),

      highlights:
        normalizeStringArray(
          item.highlights,
        ),
    }))
    .filter((item) => item.role);
}

function addOptionalUrl(
  payload,
  fieldName,
  value,
) {
  const normalizedUrl =
    normalizeWebUrl(value);

  if (normalizedUrl) {
    payload[fieldName] =
      normalizedUrl;
  }
}

function createProjectPayload(
  project,
  index,
  existingData,
  publishProjects,
  isNewProject,
) {
  const payload = {
    title:
      cleanText(project.title) ||
      `Project ${index + 1}`,

    slug:
      cleanText(project.slug) ||
      createDocumentId(
        project,
        index,
      ),

    category:
      cleanText(
        project.category,
      ) || "Unity Game",

    icon:
      cleanText(project.icon) ||
      "package",

    visualStyle:
      cleanText(
        project.visualStyle,
      ) ||
      "from-cyan-500/20 to-violet-500/20",

    summary: cleanText(
      project.summary,
    ),

    description: cleanText(
      project.description,
    ),

    role:
      cleanText(project.role) ||
      "Unity Game Developer",

    responsibilities:
      normalizeStringArray(
        project.responsibilities,
      ),

    technologies:
      normalizeStringArray(
        project.technologies,
      ),

    order: index,

    updatedAt: serverTimestamp(),
  };

  if (
    Array.isArray(
      project.features,
    )
  ) {
    payload.features =
      normalizeStringArray(
        project.features,
      );
  }

  const coverImage =
    normalizeMediaAsset(
      project.coverImage,
    );

  if (coverImage) {
    payload.coverImage =
      coverImage;
  }

  const screenshots =
    normalizeScreenshots(
      project.screenshots,
    );

  if (screenshots.length > 0) {
    payload.screenshots =
      screenshots;
  }

  addOptionalUrl(
    payload,
    "github",
    project.github,
  );

  addOptionalUrl(
    payload,
    "live",
    project.live,
  );

  addOptionalUrl(
    payload,
    "video",
    project.video,
  );

  addOptionalUrl(
    payload,
    "playStore",
    project.playStore,
  );

  const videoEmbed =
    cleanText(project.videoEmbed);

  if (videoEmbed) {
    payload.videoEmbed =
      videoEmbed;
  }

  if (isNewProject) {
    payload.createdAt =
      serverTimestamp();

    payload.featured = false;

    payload.published = Boolean(
      publishProjects,
    );
  } else if (publishProjects) {
    payload.published = true;
  } else if (
    typeof existingData.published !==
    "boolean"
  ) {
    payload.published = false;
  }

  return payload;
}

export function getPortfolioImportSummary() {
  return {
    profileName:
      cleanText(profile.name),

    navigationCount:
      Array.isArray(navigation)
        ? navigation.length
        : 0,

    focusAreaCount:
      Array.isArray(focusAreas)
        ? focusAreas.length
        : 0,

    skillGroupCount:
      Array.isArray(skillGroups)
        ? skillGroups.length
        : 0,

    experienceCount:
      Array.isArray(experience)
        ? experience.length
        : 0,

    projectCount:
      Array.isArray(projects)
        ? projects.length
        : 0,
  };
}

export async function importPortfolioData(
  options = {},
) {
  const {
    publishProjects = true,
  } = options;

  if (!Array.isArray(projects)) {
    throw new Error(
      "Projects data is missing from portfolioData.js.",
    );
  }

  const siteContentReference = doc(
    db,
    ...SITE_CONTENT_PATH,
  );

  const projectsCollection =
    collection(db, "projects");

  const [
    siteContentSnapshot,
    existingProjectsSnapshot,
  ] = await Promise.all([
    getDoc(siteContentReference),

    getDocs(projectsCollection),
  ]);

  const existingSiteContent =
    siteContentSnapshot.exists()
      ? siteContentSnapshot.data()
      : {};

  const existingProfile =
    existingSiteContent.profile &&
    typeof existingSiteContent.profile ===
      "object"
      ? existingSiteContent.profile
      : {};

  const existingBySlug =
    new Map();

  const existingByTitle =
    new Map();

  existingProjectsSnapshot.docs.forEach(
    (projectDocument) => {
      const data =
        projectDocument.data();

      const slug = cleanText(
        data.slug,
      );

      const titleKey =
        normalizeSearchText(
          data.title,
        );

      if (slug) {
        existingBySlug.set(slug, {
          reference:
            projectDocument.ref,

          data,
        });
      }

      if (titleKey) {
        existingByTitle.set(
          titleKey,
          {
            reference:
              projectDocument.ref,

            data,
          },
        );
      }
    },
  );

  const batch = writeBatch(db);

  batch.set(
    siteContentReference,

    {
      profile: {
        ...existingProfile,
        ...createProfilePayload(),
      },

      navigation:
        createNavigationPayload(),

      focusAreas:
        createFocusAreasPayload(),

      skillGroups:
        createSkillGroupsPayload(),

      experience:
        createExperiencePayload(),

      importMetadata: {
        source:
          "portfolioData.js",

        projectCount:
          projects.length,

        importedAt:
          serverTimestamp(),
      },

      updatedAt:
        serverTimestamp(),
    },

    {
      merge: true,
    },
  );

  let createdProjectCount = 0;
  let updatedProjectCount = 0;

  projects.forEach(
    (project, index) => {
      const slug =
        cleanText(project.slug) ||
        createDocumentId(
          project,
          index,
        );

      const titleKey =
        normalizeSearchText(
          project.title,
        );

      const existingProject =
        existingBySlug.get(slug) ||
        existingByTitle.get(
          titleKey,
        );

      const projectReference =
        existingProject?.reference ||
        doc(
          db,
          "projects",
          createDocumentId(
            project,
            index,
          ),
        );

      const existingData =
        existingProject?.data || {};

      const isNewProject =
        !existingProject;

      const projectPayload =
        createProjectPayload(
          project,
          index,
          existingData,
          publishProjects,
          isNewProject,
        );

      batch.set(
        projectReference,
        projectPayload,
        {
          merge: true,
        },
      );

      if (isNewProject) {
        createdProjectCount += 1;
      } else {
        updatedProjectCount += 1;
      }
    },
  );

  await batch.commit();

  return {
    totalProjectCount:
      projects.length,

    createdProjectCount,
    updatedProjectCount,

    profileImported: true,

    navigationCount:
      navigation.length,

    focusAreaCount:
      focusAreas.length,

    skillGroupCount:
      skillGroups.length,

    experienceCount:
      experience.length,

    published:
      Boolean(publishProjects),
  };
}