import { useContent } from "../data";
import React, { useState, useMemo, useEffect } from "react";
import { BlogPost } from "../types";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Search, ArrowLeft, Share2, Check } from "lucide-react";
import {
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "./motion/MotionWrapper";
import { motion } from "motion/react";

interface BlogsProps {
  initialPostId?: string | null;
  onBackToPortfolio?: () => void;
}

export const Blogs: React.FC<BlogsProps> = ({
  initialPostId,
  onBackToPortfolio,
}) => {
  const { blogs: blogsData, profile } = useContent();
  const posts = blogsData as BlogPost[];
  const [selectedPostId, setSelectedPostId] = useState<string | null>(
    initialPostId || null,
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [shareFeedback, setShareFeedback] = useState<{
    id: string | number;
    text: string;
  } | null>(null);

  // Sync with initialPostId prop
  useEffect(() => {
    setSelectedPostId(initialPostId || null);
  }, [initialPostId]);

  // Categories extraction
  const categories = useMemo(() => {
    const set = new Set<string>();
    set.add("all");
    posts.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [posts]);

  // Filtered post list
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchCat =
        selectedCategory === "all" || post.category === selectedCategory;
      const matchSearch =
        searchQuery.trim() === "" ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.id.includes(searchQuery);
      return matchCat && matchSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const activePost = useMemo(() => {
    if (!selectedPostId) return null;
    return (
      posts.find((p) => p.id === selectedPostId || p.slug === selectedPostId) ||
      null
    );
  }, [posts, selectedPostId]);

  const selectPost = (id: string | null) => {
    setSelectedPostId(id);
    if (id) {
      window.location.hash = `post-${id}`;
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.location.hash = "blogs";
    }
  };

  const getPostUrl = (postId: string | number): string => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.hash = `post-${postId}`;
      return url.toString();
    }
    return `#post-${postId}`;
  };

  const handleShare = async (post: BlogPost, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }

    const postUrl = getPostUrl(post.id);
    const shareData = {
      title: `${post.title} | ${profile.name}`,
      text: post.summary || post.title,
      url: postUrl,
    };

    // 1. Try Web Share API first
    if (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function"
    ) {
      try {
        await navigator.share(shareData);
        setShareFeedback({ id: post.id, text: "shared!" });
        setTimeout(() => setShareFeedback(null), 2500);
        return;
      } catch (err: any) {
        // User dismissed the native share sheet
        if (err?.name === "AbortError") {
          return;
        }
        // If native sharing failed for another reason, proceed to clipboard fallback
      }
    }

    // 2. Fallback: Copy link to clipboard
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(postUrl);
        setShareFeedback({ id: post.id, text: "link copied!" });
        setTimeout(() => setShareFeedback(null), 2500);
      } else {
        const textArea = document.createElement("textarea");
        textArea.value = postUrl;
        textArea.style.position = "fixed";
        textArea.style.opacity = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        setShareFeedback({ id: post.id, text: "link copied!" });
        setTimeout(() => setShareFeedback(null), 2500);
      }
    } catch {
      setShareFeedback({ id: post.id, text: "copy failed" });
      setTimeout(() => setShareFeedback(null), 2500);
    }
  };

  // If a post is active, show the Reader view with smooth scroll popup
  if (activePost) {
    return (
      <ScrollReveal
        direction="up"
        distance={20}
        duration={0.5}
        className="space-y-6"
      >
        {/* Navigation back and top share action */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => selectPost(null)}
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-green-700 transition-colors font-mono cursor-pointer link-glow"
          >
            <ArrowLeft className="h-3.5 w-3.5" />← back to all posts
          </button>

          {/* Web Share API Share Button */}
          <button
            type="button"
            onClick={(e) => handleShare(activePost, e)}
            title="Share this blog post"
            className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-white/80 px-3 py-1.5 text-xs font-mono text-zinc-600 hover:text-zinc-900 hover:border-zinc-400 transition shadow-2xs cursor-pointer"
          >
            {shareFeedback?.id === activePost.id ? (
              <>
                <Check className="h-3.5 w-3.5 text-green-700" />
                <span className="text-green-700 font-semibold">
                  {shareFeedback.text}
                </span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5 text-green-700" />
                <span>share</span>
              </>
            )}
          </button>
        </div>

        {/* Reader Container */}
        <article className="glass glass-strong rounded-2xl p-6 md:p-10 space-y-6 shadow-sm">
          <header className="border-b border-zinc-200/70 pb-6">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-900 mb-3">
              {activePost.title}
            </h1>
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 font-mono">
              <div className="flex flex-wrap items-center gap-3">
                <time className="text-green-700 font-medium">
                  {displayDate(activePost.date)}
                </time>
                {activePost.category && (
                  <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-600">
                    {activePost.category}
                  </span>
                )}
                <span className="text-zinc-400">
                  {Math.max(
                    1,
                    Math.ceil(activePost.content.split(/\s+/).length / 200),
                  )}{" "}
                  min read
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => handleShare(activePost, e)}
                className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-500 hover:text-green-700 transition cursor-pointer"
                title="Share link via Web Share API"
              >
                {shareFeedback?.id === activePost.id ? (
                  <span className="text-green-700 font-medium flex items-center gap-1">
                    <Check className="h-3 w-3" /> {shareFeedback.text}
                  </span>
                ) : (
                  <span className="flex items-center gap-1">
                    <Share2 className="h-3 w-3" /> share post
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* Markdown Content */}
          <div className="markdown-body text-sm leading-relaxed text-zinc-800">
            <Markdown remarkPlugins={[remarkGfm]}>
              {activePost.content}
            </Markdown>
          </div>

          {/* Bottom Back & Share Controls */}
          <div className="pt-8 border-t border-zinc-200/60 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => selectPost(null)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-4 py-2 text-xs font-mono text-white hover:bg-zinc-800 transition cursor-pointer shadow-xs"
            >
              ← back to all posts
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={(e) => handleShare(activePost, e)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200/80 bg-white/90 px-3.5 py-2 text-xs font-mono text-zinc-700 hover:text-green-700 hover:border-green-700/50 transition cursor-pointer shadow-2xs"
                title="Share this blog post"
              >
                {shareFeedback?.id === activePost.id ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-green-700" />
                    <span className="text-green-700 font-semibold">
                      {shareFeedback.text}
                    </span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-3.5 w-3.5 text-zinc-500" />
                    <span>share post</span>
                  </>
                )}
              </button>
              <span className="text-xs text-zinc-400 font-mono hidden sm:inline">
                {profile.name}
              </span>
            </div>
          </div>
        </article>
      </ScrollReveal>
    );
  }

  // Otherwise, render the Blog Index / Directory with scroll popups
  return (
    <section className="space-y-6">
      {/* Blog Header & Controls Box */}
      <ScrollReveal direction="up" distance={24} duration={0.55}>
        <div className="glass rounded-2xl p-6 space-y-4 shadow-sm">
          {onBackToPortfolio && (
            <div className="pb-1">
              <button
                type="button"
                onClick={onBackToPortfolio}
                className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-green-700 transition-colors font-mono cursor-pointer link-glow"
              >
                <ArrowLeft className="h-3.5 w-3.5" />← back to portfolio
              </button>
            </div>
          )}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-zinc-200/60 pb-3">
            <div>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight text-zinc-900">
                {profile.blogHeading}
              </h2>
              <p className="text-xs text-zinc-500 font-mono mt-1">
                {profile.blogIntro}
              </p>
            </div>
            <span className="text-xs font-mono text-green-700 font-medium">
              {filteredPosts.length} post{filteredPosts.length === 1 ? "" : "s"}
            </span>
          </div>

          {/* Search and Category Filters */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                placeholder="Search posts…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 bg-white/80 py-2 pl-9 pr-4 text-xs font-mono text-zinc-800 placeholder-zinc-400 focus:border-green-700 focus:outline-hidden"
              />
            </div>

            {categories.length > 2 && (
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg px-2.5 py-1.5 transition-all duration-200 cursor-pointer text-[11px] ${
                      selectedCategory === cat
                        ? "bg-zinc-900 text-white shadow-xs"
                        : "bg-white/80 border border-zinc-200 text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </ScrollReveal>

      {/* Posts List with Scroll-Triggered Popups & Share Buttons */}
      <StaggerContainer
        key={`${selectedCategory}-${searchQuery}`}
        staggerDelay={0.06}
        className="space-y-4"
      >
        {filteredPosts.map((post) => (
          <StaggerItem key={post.id}>
            <motion.article
              whileHover={{ y: -3, scale: 1.008 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => selectPost(post.id)}
              className="glass glass-hover group rounded-2xl p-6 cursor-pointer transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-2 gap-2">
                <h3 className="text-base md:text-lg font-bold text-zinc-900">
                  <span className="link-glow group-hover:text-green-700 transition-colors">
                    {post.title}
                  </span>
                </h3>
                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="text-xs text-green-700 font-mono font-medium">
                    {displayDate(post.date)}
                  </span>
                  <span className="text-[10px] text-zinc-400 font-mono">
                    {post.category}
                  </span>

                  {/* Share button on post card */}
                  <button
                    type="button"
                    onClick={(e) => handleShare(post, e)}
                    title="Share this blog post"
                    className="p-1 rounded-md text-zinc-400 hover:text-green-700 hover:bg-white/90 transition-colors cursor-pointer inline-flex items-center gap-1"
                  >
                    {shareFeedback?.id === post.id ? (
                      <span className="text-[10px] text-green-700 font-mono font-medium flex items-center gap-1">
                        <Check className="h-3 w-3" /> {shareFeedback.text}
                      </span>
                    ) : (
                      <Share2 className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
              <p className="text-zinc-600 leading-relaxed text-xs md:text-sm">
                {post.summary}
              </p>
            </motion.article>
          </StaggerItem>
        ))}

        {filteredPosts.length === 0 && (
          <ScrollReveal direction="up">
            <div className="glass rounded-2xl p-12 text-center text-zinc-500 font-mono text-xs">
              {posts.length ? "no matching posts." : "no posts yet."}
            </div>
          </ScrollReveal>
        )}
      </StaggerContainer>
    </section>
  );
};

export default Blogs;

function displayDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? new Date(value + "T12:00:00").toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : value;
}
