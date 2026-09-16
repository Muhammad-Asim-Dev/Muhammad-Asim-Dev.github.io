import BackgroundEffects from "./BackgroundEffects";
import Footer from "./Footer";
import Navbar from "./Navbar";
import ScrollToTop from "./ScrollToTop";
import SiteContentProvider from "../context/SiteContentProvider";

function PublicSiteLayout({ children }) {
  return (
    <SiteContentProvider>
      <div className="min-h-screen overflow-x-hidden bg-ink-950 text-slate-100">
        <BackgroundEffects />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
        <ScrollToTop />
      </div>
    </SiteContentProvider>
  );
}

export default PublicSiteLayout;
