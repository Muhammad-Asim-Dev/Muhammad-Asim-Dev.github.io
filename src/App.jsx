import { Route, Routes } from "react-router-dom";

import AdminDashboard from "./admin/AdminDashboard";
import AdminLogin from "./admin/AdminLogin";
import BackupManager from "./admin/BackupManager";
import PortfolioDataImporter from "./admin/PortfolioDataImporter";
import ProtectedRoute from "./admin/ProtectedRoute";
import SiteContentEditor from "./admin/SiteContentEditor";

import About from "./components/About";
import AssetStoreShowcase from "./components/AssetStoreShowcase";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import NotFound from "./components/NotFound";
import PortfolioSeo from "./components/PortfolioSeo";
import Projects from "./components/Projects";
import PublicSiteLayout from "./components/PublicSiteLayout";
import Skills from "./components/Skills";

import AssetStoreProductPage from "./pages/AssetStoreProductPage";
import AssetStoreProductsPage from "./pages/AssetStoreProductsPage";
import SupportPage from "./pages/SupportPage";

function PortfolioWebsite() {
  return (
    <PublicSiteLayout>
      <PortfolioSeo />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <AssetStoreShowcase />
      <Experience />
      <Contact />
    </PublicSiteLayout>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioWebsite />} />

      <Route
        path="/asset-store"
        element={
          <PublicSiteLayout>
            <AssetStoreProductsPage />
          </PublicSiteLayout>
        }
      />

      <Route
        path="/asset-store/:slug"
        element={
          <PublicSiteLayout>
            <AssetStoreProductPage />
          </PublicSiteLayout>
        }
      />

      <Route
        path="/support"
        element={
          <PublicSiteLayout>
            <SupportPage />
          </PublicSiteLayout>
        }
      />

      <Route path="/admin/login" element={<AdminLogin />} />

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

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
