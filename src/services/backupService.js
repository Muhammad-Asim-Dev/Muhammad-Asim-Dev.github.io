import {
  Timestamp,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  writeBatch,
} from "firebase/firestore";

import { db } from "./firebase";

const BACKUP_FORMAT =
  "muhammad-asim-portfolio-backup";

const BACKUP_VERSION = 1;

const MAX_BACKUP_FILE_SIZE =
  10 * 1024 * 1024;

const PROJECT_BATCH_SIZE = 400;

function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value)
  );
}

function serializeFirestoreValue(
  value,
) {
  if (value instanceof Timestamp) {
    return {
      __portfolioType:
        "firestore-timestamp",

      value: value
        .toDate()
        .toISOString(),
    };
  }

  if (value instanceof Date) {
    return {
      __portfolioType: "date",

      value: value.toISOString(),
    };
  }

  if (Array.isArray(value)) {
    return value.map(
      serializeFirestoreValue,
    );
  }

  if (isPlainObject(value)) {
    return Object.fromEntries(
      Object.entries(value).map(
        ([key, nestedValue]) => [
          key,

          serializeFirestoreValue(
            nestedValue,
          ),
        ],
      ),
    );
  }

  return value;
}

function deserializeFirestoreValue(
  value,
) {
  if (Array.isArray(value)) {
    return value.map(
      deserializeFirestoreValue,
    );
  }

  if (!isPlainObject(value)) {
    return value;
  }

  if (
    value.__portfolioType ===
    "firestore-timestamp"
  ) {
    const date = new Date(
      value.value,
    );

    if (
      Number.isNaN(date.getTime())
    ) {
      return null;
    }

    return Timestamp.fromDate(date);
  }

  if (
    value.__portfolioType ===
    "date"
  ) {
    const date = new Date(
      value.value,
    );

    return Number.isNaN(
      date.getTime(),
    )
      ? null
      : date;
  }

  return Object.fromEntries(
    Object.entries(value).map(
      ([key, nestedValue]) => [
        key,

        deserializeFirestoreValue(
          nestedValue,
        ),
      ],
    ),
  );
}

function isValidDocumentId(value) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    !value.includes("/")
  );
}

function validateProjectBackupItem(
  project,
  index,
) {
  if (!isPlainObject(project)) {
    throw new Error(
      `Project backup item ${index + 1} is invalid.`,
    );
  }

  if (
    !isValidDocumentId(project.id)
  ) {
    throw new Error(
      `Project backup item ${index + 1} has an invalid document ID.`,
    );
  }

  if (
    !isPlainObject(project.data)
  ) {
    throw new Error(
      `Project backup item ${index + 1} has invalid project data.`,
    );
  }
}

export function validatePortfolioBackup(
  backup,
) {
  if (!isPlainObject(backup)) {
    throw new Error(
      "The selected file does not contain a valid backup.",
    );
  }

  if (
    backup.format !== BACKUP_FORMAT
  ) {
    throw new Error(
      "This JSON file is not a Portfolio CMS backup.",
    );
  }

  if (
    backup.version !==
    BACKUP_VERSION
  ) {
    throw new Error(
      `Unsupported backup version: ${backup.version}.`,
    );
  }

  if (
    !Array.isArray(
      backup.projects,
    )
  ) {
    throw new Error(
      "The backup does not contain a valid projects list.",
    );
  }

  backup.projects.forEach(
    validateProjectBackupItem,
  );

  if (
    backup.siteContent !== null &&
    backup.siteContent !==
      undefined
  ) {
    if (
      !isPlainObject(
        backup.siteContent,
      ) ||
      !isPlainObject(
        backup.siteContent.data,
      )
    ) {
      throw new Error(
        "The backup contains invalid site content.",
      );
    }
  }

  return {
    projectCount:
      backup.projects.length,

    hasSiteContent: Boolean(
      backup.siteContent?.data,
    ),

    exportedAt:
      typeof backup.exportedAt ===
      "string"
        ? backup.exportedAt
        : "",

    version: backup.version,
  };
}

export async function createPortfolioBackup() {
  const projectsReference =
    collection(db, "projects");

  const siteContentReference = doc(
    db,
    "siteContent",
    "portfolio",
  );

  const [
    projectsSnapshot,
    siteContentSnapshot,
  ] = await Promise.all([
    getDocs(projectsReference),
    getDoc(siteContentReference),
  ]);

  const projects =
    projectsSnapshot.docs.map(
      (projectDocument) => ({
        id: projectDocument.id,

        data:
          serializeFirestoreValue(
            projectDocument.data(),
          ),
      }),
    );

  const siteContent =
    siteContentSnapshot.exists()
      ? {
          id: "portfolio",

          data:
            serializeFirestoreValue(
              siteContentSnapshot.data(),
            ),
        }
      : null;

  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,

    exportedAt:
      new Date().toISOString(),

    source: {
      application:
        "Muhammad Asim Portfolio CMS",

      projectCollection:
        "projects",

      siteContentDocument:
        "siteContent/portfolio",
    },

    projects,
    siteContent,
  };
}

function createBackupFileName() {
  const date = new Date();

  const timestamp = date
    .toISOString()
    .replaceAll(":", "-")
    .replaceAll(".", "-");

  return `portfolio-backup-${timestamp}.json`;
}

export async function downloadPortfolioBackup() {
  const backup =
    await createPortfolioBackup();

  const json = JSON.stringify(
    backup,
    null,
    2,
  );

  const blob = new Blob([json], {
    type: "application/json",
  });

  const downloadUrl =
    URL.createObjectURL(blob);

  const anchor =
    document.createElement("a");

  anchor.href = downloadUrl;

  anchor.download =
    createBackupFileName();

  document.body.appendChild(
    anchor,
  );

  anchor.click();
  anchor.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(
      downloadUrl,
    );
  }, 1000);

  return {
    projectCount:
      backup.projects.length,

    hasSiteContent: Boolean(
      backup.siteContent,
    ),
  };
}

export async function readPortfolioBackupFile(
  file,
) {
  if (!(file instanceof File)) {
    throw new Error(
      "Please select a valid JSON backup file.",
    );
  }

  if (
    file.size >
    MAX_BACKUP_FILE_SIZE
  ) {
    throw new Error(
      "Backup file must be smaller than 10 MB.",
    );
  }

  const hasJsonExtension =
    file.name
      .toLowerCase()
      .endsWith(".json");

  const hasJsonMimeType =
    file.type ===
      "application/json" ||
    file.type === "";

  if (
    !hasJsonExtension &&
    !hasJsonMimeType
  ) {
    throw new Error(
      "Please select a JSON backup file.",
    );
  }

  let parsedBackup;

  try {
    const fileText =
      await file.text();

    parsedBackup =
      JSON.parse(fileText);
  } catch {
    throw new Error(
      "The selected file contains invalid JSON.",
    );
  }

  const summary =
    validatePortfolioBackup(
      parsedBackup,
    );

  return {
    backup: parsedBackup,
    summary,
  };
}

async function restoreProjects(
  projectBackups,
) {
  let restoredCount = 0;

  for (
    let startIndex = 0;
    startIndex <
    projectBackups.length;
    startIndex += PROJECT_BATCH_SIZE
  ) {
    const projectChunk =
      projectBackups.slice(
        startIndex,
        startIndex +
          PROJECT_BATCH_SIZE,
      );

    const batch = writeBatch(db);

    projectChunk.forEach(
      (projectBackup) => {
        const projectReference =
          doc(
            db,
            "projects",
            projectBackup.id,
          );

        const projectData =
          deserializeFirestoreValue(
            projectBackup.data,
          );

        batch.set(
          projectReference,
          projectData,
          {
            merge: true,
          },
        );
      },
    );

    await batch.commit();

    restoredCount +=
      projectChunk.length;
  }

  return restoredCount;
}

async function restoreSiteContent(
  siteContentBackup,
) {
  if (
    !siteContentBackup?.data
  ) {
    return false;
  }

  const siteContentReference = doc(
    db,
    "siteContent",
    "portfolio",
  );

  const siteContentData =
    deserializeFirestoreValue(
      siteContentBackup.data,
    );

  await setDoc(
    siteContentReference,
    siteContentData,
    {
      merge: true,
    },
  );

  return true;
}

export async function restorePortfolioBackup(
  backup,
  options = {},
) {
  validatePortfolioBackup(backup);

  const {
    restoreProjectData = true,
    restoreSiteContentData = true,
  } = options;

  if (
    !restoreProjectData &&
    !restoreSiteContentData
  ) {
    throw new Error(
      "Select at least one restore option.",
    );
  }

  let restoredProjectCount = 0;
  let restoredSiteContent = false;

  if (restoreProjectData) {
    restoredProjectCount =
      await restoreProjects(
        backup.projects,
      );
  }

  if (restoreSiteContentData) {
    restoredSiteContent =
      await restoreSiteContent(
        backup.siteContent,
      );
  }

  return {
    restoredProjectCount,
    restoredSiteContent,
  };
}