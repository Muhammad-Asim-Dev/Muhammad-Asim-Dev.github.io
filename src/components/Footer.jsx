import useSiteContent from "../hooks/useSiteContent";

function Footer() {
  const { profile } =
    useSiteContent();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink-950 py-8">
      <div className="container-shell flex flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()}{" "}
          {profile.name}. All rights
          reserved.
        </p>

        <p>
          Built with React, Vite,
          Tailwind CSS and Framer
          Motion.
        </p>
      </div>
    </footer>
  );
}

export default Footer;