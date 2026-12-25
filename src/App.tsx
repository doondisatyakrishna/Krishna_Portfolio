import { useContent } from "./data";
import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Interests } from "./components/Interests";
import { Aside } from "./components/Aside";
const Blogs = React.lazy(() => import("./components/Blogs"));
import { Footer } from "./components/Footer";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const { blogs: blogsData, projects, experience, interests } = useContent();
  const [currentView, setCurrentView] = useState<"portfolio" | "blogs">(
    location.hash === "#blogs" || location.hash.startsWith("#post-")
      ? "blogs"
      : "portfolio",
  );
  const [activeBlogId, setActiveBlogId] = useState<string | null>(
    location.hash.startsWith("#post-") ? location.hash.slice(6) : null,
  );

  // Handle hash changes like #blogs or #18
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace(/^#/, "").trim();
      if (hash === "blogs") {
        setCurrentView("blogs");
        setActiveBlogId(null);
      } else if (hash.startsWith("post-")) {
        const id = hash.replace("post-", "");
        setCurrentView("blogs");
        setActiveBlogId(id);
      } else {
        setCurrentView("portfolio");
        setActiveBlogId(null);
      }
    };

    handleHash();
    window.addEventListener("hashchange", handleHash);
    return () => window.removeEventListener("hashchange", handleHash);
  }, []);

  const handleNavigateToBlogs = (postId?: string) => {
    setCurrentView("blogs");
    if (postId) {
      setActiveBlogId(postId);
      window.location.hash = `post-${postId}`;
    } else {
      setActiveBlogId(null);
      window.location.hash = "blogs";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewChange = (view: "portfolio" | "blogs") => {
    setCurrentView(view);
    if (view === "portfolio") {
      window.location.hash = "";
    } else {
      window.location.hash = "blogs";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen p-4 sm:p-6 md:p-12 max-w-5xl mx-auto">
      {/* Drifting Ambient Background Blobs */}
      <div className="blob-field">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="blob blob-c" />
      </div>

      {/* Top Glass Navigation */}
      <Navbar
        currentView={currentView}
        onViewChange={handleViewChange}
        blogCount={(blogsData as any[]).length}
      />

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        {currentView === "portfolio" ? (
          <motion.main
            key="portfolio"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 md:grid-cols-12 gap-12"
          >
            {/* Main 8-Column Stream */}
            <div className="md:col-span-8 space-y-12">
              {/* 1. Hero */}
              <Hero />

              {/* 2. History */}
              {!!experience.length && <Experience />}

              {/* 3. Selected Works */}
              {!!projects.length && <Projects />}

              {/* 4. Interests */}
              {!!interests.length && <Interests />}
            </div>

            {/* Aside 4-Column Sidebar */}
            <div className="md:col-span-4 md:pl-2">
              <Aside onNavigateToBlogs={() => handleNavigateToBlogs()} />
            </div>
          </motion.main>
        ) : (
          <motion.main
            key="blogs"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto"
          >
            <React.Suspense fallback={<p>Loading…</p>}>
              <Blogs
                initialPostId={activeBlogId}
                onBackToPortfolio={() => handleViewChange("portfolio")}
              />
            </React.Suspense>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Footer */}
      <Footer />
    </div>
  );
}
