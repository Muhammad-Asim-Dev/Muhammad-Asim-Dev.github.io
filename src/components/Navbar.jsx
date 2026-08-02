import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  useEffect,
  useState,
} from "react";

import {
  FiMenu,
  FiX,
} from "react-icons/fi";

import useSiteContent from "../hooks/useSiteContent";

function Navbar() {
  const {
    navigation,
    profile,
  } = useSiteContent();

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [scrolled, setScrolled] =
    useState(false);

  const navigationItems =
    Array.isArray(navigation)
      ? navigation
      : [];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(
        window.scrollY > 16,
      );
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      {
        passive: true,
      },
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll,
      );
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow =
      menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow =
        "";
    };
  }, [menuOpen]);

  const scrollToSection = (
    sectionReference,
  ) => {
    const sectionId =
      sectionReference.replace(
        "#",
        "",
      );

    const section =
      document.getElementById(
        sectionId,
      );

    if (!section) {
      return;
    }

    setMenuOpen(false);

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink-950/85 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav
        className="container-shell flex h-20 items-center justify-between"
        aria-label="Main navigation"
      >
        <button
          type="button"
          onClick={() =>
            scrollToSection("#home")
          }
          className="focus-ring flex items-center gap-3 rounded-lg text-left"
          aria-label={`${profile.name} home`}
        >
          <span className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-brand-400/30 bg-brand-400/10 font-display text-sm font-bold text-brand-300">
            {profile.avatar?.url ? (
              <img
                src={
                  profile.avatar.url
                }
                alt=""
                className="h-full w-full object-cover"
              />
            ) : (
              profile.initials
            )}
          </span>

          <span className="hidden font-display text-sm font-semibold tracking-wide text-white sm:block">
            {profile.name}
          </span>
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {navigationItems.map(
            (item) => (
              <button
                key={`${item.label}-${item.href}`}
                type="button"
                onClick={() =>
                  scrollToSection(
                    item.href,
                  )
                }
                className="focus-ring rounded-md text-sm font-medium text-slate-300 transition hover:text-brand-300"
              >
                {item.label}
              </button>
            ),
          )}

          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="focus-ring rounded-xl border border-brand-400/35 bg-brand-400/10 px-4 py-2 text-sm font-semibold text-brand-300 transition hover:border-brand-300 hover:bg-brand-400/15"
            >
              GitHub
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setMenuOpen(
              (currentValue) =>
                !currentValue,
            );
          }}
          className="focus-ring grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-xl text-white md:hidden"
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <FiX />
          ) : (
            <FiMenu />
          )}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -12,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -12,
            }}
            className="border-t border-white/10 bg-ink-950/98 px-4 pb-6 pt-4 backdrop-blur-xl md:hidden"
          >
            <div className="container-shell flex flex-col gap-2">
              {navigationItems.map(
                (item) => (
                  <button
                    key={`${item.label}-${item.href}`}
                    type="button"
                    onClick={() =>
                      scrollToSection(
                        item.href,
                      )
                    }
                    className="focus-ring rounded-xl px-4 py-3 text-left text-base font-medium text-slate-200 transition hover:bg-white/5 hover:text-brand-300"
                  >
                    {item.label}
                  </button>
                ),
              )}

              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => {
                    setMenuOpen(false);
                  }}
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