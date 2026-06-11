/**
 * App.tsx - Root application component.
 *
 * Manages global state (posts, loading, error, dark mode, toasts) and
 * orchestrates API calls.  Implements optimistic UI updates for delete.
 */

import { useState, useEffect, useCallback } from "react";
import type { Post, ToastMessage } from "./types";
import { fetchPosts, createPost, deletePost } from "./api";

import Navbar from "./components/Navbar";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";
import Loader from "./components/Loader";
import Toast from "./components/Toast";

export default function App() {
  // ---------------------------------------------------------------------------
  // State
  // ---------------------------------------------------------------------------

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [dark, setDark] = useState(() => {
    // Respect saved preference or system preference on first load
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("dark-mode");
      if (saved !== null) return saved === "true";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Toast counter for unique ids
  const [toastId, setToastId] = useState(0);

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------

  /** Push a new toast notification. */
  const addToast = useCallback(
    (text: string, type: "success" | "error") => {
      setToastId((prev) => prev + 1);
      setToasts((prev) => [...prev, { id: toastId + 1, text, type }]);
    },
    [toastId],
  );

  /** Remove a toast by id. */
  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ---------------------------------------------------------------------------
  // Data fetching
  // ---------------------------------------------------------------------------

  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchPosts();
      setPosts(data);
    } catch {
      setError("Failed to load posts. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // ---------------------------------------------------------------------------
  // Actions
  // ---------------------------------------------------------------------------

  /** Create a new post via the API. */
  async function handleCreate(title: string, body: string) {
    try {
      const newPost = await createPost({ title, body });
      setPosts((prev) => [...prev, newPost]);
      addToast("Post created successfully!", "success");
    } catch {
      addToast("Failed to create post.", "error");
    }
  }

  /** Delete a post with optimistic UI: remove instantly, rollback on failure. */
  async function handleDelete(id: number) {
    // Optimistic removal
    const previousPosts = posts;
    setPosts((prev) => prev.filter((p) => p.id !== id));

    try {
      await deletePost(id);
      addToast("Post deleted.", "success");
    } catch {
      // Rollback
      setPosts(previousPosts);
      addToast("Failed to delete post.", "error");
    }
  }

  // ---------------------------------------------------------------------------
  // Dark mode persistence
  // ---------------------------------------------------------------------------

  function toggleDark() {
    setDark((prev) => {
      const next = !prev;
      localStorage.setItem("dark-mode", String(next));
      return next;
    });
  }

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------

  return (
    <div
      className={`
        min-h-screen transition-colors duration-300
        ${dark ? "bg-gray-950 text-gray-100" : "bg-gray-50 text-gray-900"}
      `}
    >
      <Navbar dark={dark} onToggleDark={toggleDark} />

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        {/* Section: Create Post */}
        <section className="mb-10">
          <PostForm dark={dark} onSubmit={handleCreate} />
        </section>

        {/* Section: Posts */}
        <section>
          <h2
            className={`
              mb-5 text-lg font-semibold
              ${dark ? "text-gray-200" : "text-gray-800"}
            `}
          >
            📚 All Posts
          </h2>

          {/* Error alert */}
          {error && (
            <div className="mb-6 rounded-xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-700 shadow-sm dark:border-red-700 dark:bg-red-900/30 dark:text-red-300">
              <span className="mr-2 font-semibold">⚠️ Error:</span>
              {error}
            </div>
          )}

          {loading ? <Loader dark={dark} /> : <PostList posts={posts} dark={dark} onDelete={handleDelete} />}
        </section>
      </main>

      {/* Toasts */}
      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
