import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from "firebase/firestore";

import { db } from "./firebase";

const projectsCollection = collection(
  db,
  "projects",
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

function cleanOptionalNumber(value) {
  const numberValue = Number(value);

  return Number.isFinite(numberValue) &&
    numberValue > 0
    ? numberValue
    : null;
}

function cleanMediaAsset(asset) {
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

  return {
    url,

    publicId: cleanText(
      asset.publicId,
    ),

    width: cleanOptionalNumber(
      asset.width,
    ),

    height: cleanOptionalNumber(
      asset.height,
    ),

    format: cleanText(
      asset.format,
    ),

    bytes:
      cleanOptionalNumber(
        asset.bytes,
      ) || 0,

    originalName: cleanText(
      asset.originalName,
    ),

    resourceType:
      cleanText(
        asset.resourceType,
      ) || "image",
  };
}

function cleanScreenshots(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((screenshot) =>
      cleanMediaAsset(screenshot),
    )
    .filter(Boolean);
}

function createProjectPayload(project) {
  const numericOrder = Number(
    project.order,
  );

  return {
    title: cleanText(project.title),

    category:
      cleanText(project.category) ||
      "Unity Game",

    summary: cleanText(
      project.summary,
    ),

    description: cleanText(
      project.description,
    ),

    role: cleanText(project.role),

    responsibilities:
      cleanStringArray(
        project.responsibilities,
      ),

    features: cleanStringArray(
      project.features,
    ),

    technologies:
      cleanStringArray(
        project.technologies,
      ),

    coverImage: cleanMediaAsset(
      project.coverImage,
    ),

    screenshots: cleanScreenshots(
      project.screenshots,
    ),

    github: cleanText(project.github),
    live: cleanText(project.live),
    video: cleanText(project.video),

    playStore: cleanText(
      project.playStore,
    ),

    published: Boolean(
      project.published,
    ),

    featured: Boolean(
      project.featured,
    ),

    order: Number.isFinite(
      numericOrder,
    )
      ? numericOrder
      : 0,

    icon:
      cleanText(project.icon) ||
      "package",

    visualStyle:
      cleanText(
        project.visualStyle,
      ) ||
      "from-cyan-500/20 to-violet-500/20",
  };
}

function getCreatedTime(project) {
  if (
    project.createdAt &&
    typeof project.createdAt.toMillis ===
      "function"
  ) {
    return project.createdAt.toMillis();
  }

  return 0;
}

export function subscribeToProjects(
  onProjectsChanged,
  onError,
) {
  return onSnapshot(
    projectsCollection,

    (snapshot) => {
      const projects =
        snapshot.docs.map(
          (projectDocument) => ({
            id: projectDocument.id,
            ...projectDocument.data(),
          }),
        );

      projects.sort(
        (first, second) => {
          const firstOrder = Number(
            first.order ?? 0,
          );

          const secondOrder = Number(
            second.order ?? 0,
          );

          if (
            firstOrder !== secondOrder
          ) {
            return (
              firstOrder -
              secondOrder
            );
          }

          return (
            getCreatedTime(second) -
            getCreatedTime(first)
          );
        },
      );

      onProjectsChanged(projects);
    },

    (error) => {
      console.error(
        "Unable to load projects:",
        error,
      );

      if (
        typeof onError ===
        "function"
      ) {
        onError(error);
      }
    },
  );
}

export async function createProject(
  project,
) {
  const payload =
    createProjectPayload(project);

  const documentReference =
    await addDoc(
      projectsCollection,
      {
        ...payload,
        createdAt:
          serverTimestamp(),
        updatedAt:
          serverTimestamp(),
      },
    );

  return documentReference.id;
}

export async function updateProject(
  projectId,
  project,
) {
  if (!projectId) {
    throw new Error(
      "Project ID is required.",
    );
  }

  const projectReference = doc(
    db,
    "projects",
    projectId,
  );

  const payload =
    createProjectPayload(project);

  await updateDoc(
    projectReference,
    {
      ...payload,
      updatedAt:
        serverTimestamp(),
    },
  );
}

export async function deleteProject(
  projectId,
) {
  if (!projectId) {
    throw new Error(
      "Project ID is required.",
    );
  }

  const projectReference = doc(
    db,
    "projects",
    projectId,
  );

  await deleteDoc(
    projectReference,
  );
}

export async function setProjectPublished(
  projectId,
  published,
) {
  if (!projectId) {
    throw new Error(
      "Project ID is required.",
    );
  }

  const projectReference = doc(
    db,
    "projects",
    projectId,
  );

  await updateDoc(
    projectReference,
    {
      published: Boolean(
        published,
      ),

      updatedAt:
        serverTimestamp(),
    },
  );
}

export async function updateProjectOrder(
  projects,
) {
  if (!Array.isArray(projects)) {
    throw new Error(
      "Projects array is required.",
    );
  }

  if (projects.length === 0) {
    return;
  }

  const batch = writeBatch(db);

  projects.forEach(
    (project, index) => {
      if (!project.id) {
        return;
      }

      const projectReference = doc(
        db,
        "projects",
        project.id,
      );

      batch.update(
        projectReference,
        {
          order: index,
          updatedAt:
            serverTimestamp(),
        },
      );
    },
  );

  await batch.commit();
}

export async function duplicateProject(
  project,
  nextOrder,
) {
  if (!project) {
    throw new Error(
      "Project data is required.",
    );
  }

  const originalTitle =
    cleanText(project.title) ||
    "Untitled Project";

  const duplicateData = {
    ...project,

    title: `${originalTitle} Copy`,

    published: false,
    featured: false,

    order:
      Number.isFinite(
        Number(nextOrder),
      )
        ? Number(nextOrder)
        : 0,
  };

  const payload =
    createProjectPayload(
      duplicateData,
    );

  const documentReference =
    await addDoc(
      projectsCollection,
      {
        ...payload,
        createdAt:
          serverTimestamp(),
        updatedAt:
          serverTimestamp(),
      },
    );

  return documentReference.id;
}