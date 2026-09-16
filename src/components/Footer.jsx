import { Link } from "react-router-dom";
import useSiteContent from "../hooks/useSiteContent";

function Footer() {
  const { profile } = useSiteContent();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink-950 py-8">
      <div className="container-shell flex flex-col gap-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/asset-store" className="transition hover:text-brand-300">Asset Store Tools</Link>
          <Link to="/support" className="transition hover:text-brand-300">Support</Link>
          <a href={`mailto:${profile.email}`} className="transition hover:text-brand-300">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
