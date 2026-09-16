import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiBox, FiLifeBuoy, FiMenu, FiX } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";

import useSiteContent from "../hooks/useSiteContent";

function Navbar() {
  const { navigation, profile } = useSiteContent();
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigationItems = Array.isArray(navigation) ? navigation : [];
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (sectionReference) => {
    const sectionId = sectionReference.replace("#", "");

    if (!isHome) {
      navigate("/");
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 140);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMenuOpen(false);
  };

  const goHome = () => {
    if (isHome) {
      scrollToSection("#home");
    } else {
      navigate("/");
    }
  };

  const routeLinkClass = (path) =>
    `focus-ring inline-flex shrink-0 items-center gap-1.5 rounded-md text-xs font-medium transition xl:text-sm ${
      location.pathname.startsWith(path)
        ? "text-brand-300"
        : "text-slate-300 hover:text-brand-300"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? "border-b border-white/10 bg-ink-950/90 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        className="container-shell flex h-20 items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        <button
          type="button"
          onClick={goHome}
          className="focus-ring flex shrink-0 items-center gap-3 rounded-lg text-left"
          aria-label={`${profile.name} home`}
        >
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-brand-400/30 bg-brand-400/10 font-display text-sm font-bold text-brand-300">
            {profile.avatar?.url ? (
              <img src={profile.avatar.url} alt="" className="h-full w-full object-cover" />
            ) : (
              profile.initials
            )}
          </span>

          <span className="hidden font-display text-sm font-semibold tracking-wide text-white sm:block">
            {profile.name}
          </span>
        </button>

        <div className="hidden min-w-0 items-center justify-end gap-3 lg:flex xl:gap-4">
          {navigationItems.map((item) => (
            <button
              key={`${item.label}-${item.href}`}
              type="button"
              onClick={() => scrollToSection(item.href)}
              className="focus-ring shrink-0 rounded-md text-xs font-medium text-slate-300 transition hover:text-brand-300 xl:text-sm"
            >
              {item.label}
            </button>
          ))}

          <span className="hidden h-5 w-px shrink-0 bg-white/10 xl:block" aria-hidden="true" />

          <button
            type="button"
            onClick={() => navigate("/asset-store")}
            className={routeLinkClass("/asset-store")}
          >
            <FiBox /> Asset Store
          </button>

          <button
            type="button"
            onClick={() => navigate("/support")}
            className={routeLinkClass("/support")}
          >
            <FiLifeBuoy /> Support
          </button>

          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring shrink-0 rounded-xl border border-brand-400/35 bg-brand-400/10 px-3 py-2 text-xs font-semibold text-brand-300 transition hover:border-brand-300 hover:bg-brand-400/15 xl:px-4 xl:text-sm"
            >
              GitHub
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((currentValue) => !currentValue)}
          className="focus-ring grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-xl text-white lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 bg-ink-950/98 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden"
          >
            <div className="container-shell flex flex-col gap-2">
              {navigationItems.map((item) => (
                <button
                  key={`${item.label}-${item.href}`}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className="focus-ring rounded-xl px-4 py-3 text-left text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-brand-300"
                >
                  {item.label}
                </button>
              ))}

              <div className="my-1 h-px bg-white/10" />

              <button
                type="button"
                onClick={() => navigate("/asset-store")}
                className="focus-ring flex items-center gap-3 rounded-xl px-4 py-3 text-left text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-brand-300"
              >
                <FiBox /> Asset Store
              </button>

              <button
                type="button"
                onClick={() => navigate("/support")}
                className="focus-ring flex items-center gap-3 rounded-xl px-4 py-3 text-left text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-brand-300"
              >
                <FiLifeBuoy /> Support
              </button>

              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="focus-ring mt-2 rounded-xl bg-brand-400 px-4 py-3 text-center font-semibold text-ink-950"
                >
                  Open GitHub
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
