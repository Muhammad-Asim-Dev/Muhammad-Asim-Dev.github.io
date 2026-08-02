import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  defaultSiteContent,
  subscribeToSiteContent,
} from "../services/siteContentService";

import SiteContentContext from "./SiteContentContext";

function SiteContentProvider({
  children,
}) {
  const [content, setContent] =
    useState(defaultSiteContent);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    let listenerResolved = false;

    const fallbackTimeout =
      window.setTimeout(() => {
        if (listenerResolved) {
          return;
        }

        console.warn(
          "Site content listener timed out. Using fallback content.",
        );

        setContent(
          defaultSiteContent,
        );

        setLoading(false);

        setError(
          "Using local fallback content because Firestore did not respond.",
        );
      }, 12000);

    const unsubscribe =
      subscribeToSiteContent(
        (loadedContent) => {
          listenerResolved = true;

          window.clearTimeout(
            fallbackTimeout,
          );

          setContent(loadedContent);
          setLoading(false);
          setError("");
        },

        (loadError) => {
          listenerResolved = true;

          window.clearTimeout(
            fallbackTimeout,
          );

          console.error(
            "Site content provider error:",
            loadError,
          );

          setContent(
            defaultSiteContent,
          );

          setLoading(false);

          setError(
            loadError?.code ===
              "permission-denied"
              ? "Firestore denied access to site content."
              : "Unable to load Firestore site content.",
          );
        },
      );

    return () => {
      listenerResolved = true;

      window.clearTimeout(
        fallbackTimeout,
      );

      if (
        typeof unsubscribe ===
        "function"
      ) {
        unsubscribe();
      }
    };
  }, []);

  const value = useMemo(
    () => ({
      ...content,
      loading,
      error,
    }),
    [content, loading, error],
  );

  return (
    <SiteContentContext.Provider
      value={value}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export default SiteContentProvider;