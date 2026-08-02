import {
  Route,
  Routes,
} from "react-router-dom";

import AdminDashboard from "./admin/AdminDashboard";
import AdminLogin from "./admin/AdminLogin";
import BackupManager from "./admin/BackupManager";
import PortfolioDataImporter from "./admin/PortfolioDataImporter";
import ProtectedRoute from "./admin/ProtectedRoute";
import SiteContentEditor from "./admin/SiteContentEditor";

import About from "./components/About";
import BackgroundEffects from "./components/BackgroundEffects";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import NotFound from "./components/NotFound";
import PortfolioSeo from "./components/PortfolioSeo";
import Projects from "./components/Projects";
import ScrollToTop from "./components/ScrollToTop";
import Skills from "./components/Skills";

import SiteContentProvider from "./context/SiteContentProvider";

function PortfolioWebsite() {
  return (
    <SiteContentProvider>
      <PortfolioSeo />

      <div className="min-h-screen overflow-x-hidden bg-ink-950 text-slate-100">
        <BackgroundEffects />

        <Navbar />

        <main className="relative z-10">
          <Hero />

          <About />

          <Skills />

          <Projects />

          <Experience />

          <Contact />
        </main>

        <Footer />

        <ScrollToTop />
      </div>
    </SiteContentProvider>
  );
}

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={<PortfolioWebsite />}
      />

      <Route
        path="/admin/login"
        element={<AdminLogin />}
      />

      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/content"
        element={
          <ProtectedRoute>
            <SiteContentEditor />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/import"
        element={
          <ProtectedRoute>
            <PortfolioDataImporter />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/backup"
        element={
          <ProtectedRoute>
            <BackupManager />
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default App;