import {
  useEffect,
  useState,
} from "react";

import {
  subscribeToPublishedProjects,
} from "../services/publicProjectService";

function usePublishedProjects() {
  const [projects, setProjects] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const unsubscribe =
      subscribeToPublishedProjects(
        (loadedProjects) => {
          setProjects(
            loadedProjects,
          );

          setLoading(false);
          setError("");
        },

        (loadError) => {
          setLoading(false);

          setError(
            loadError?.code ===
              "permission-denied"
              ? "Published projects could not be loaded because Firestore denied access."
              : "Projects could not be loaded. Please try again later.",
          );
        },
      );

    return unsubscribe;
  }, []);

  return {
    projects,
    loading,
    error,
  };
}

export default usePublishedProjects;