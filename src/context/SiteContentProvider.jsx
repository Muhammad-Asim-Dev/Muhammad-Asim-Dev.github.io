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
    const unsubscribe =
      subscribeToSiteContent(
        (loadedContent) => {
          setContent(loadedContent);
          setLoading(false);
          setError("");
        },

        () => {
          setLoading(false);

          setError(
            "Unable to load portfolio content.",
          );
        },
      );

    return unsubscribe;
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