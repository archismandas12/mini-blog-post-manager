/**
 * PostForm.tsx - Form for creating a new blog post.
 *
 * Includes client-side validation with inline error messages,
 * loading state for the submit button, and auto-clear on success.
 */

import { useState } from "react";

interface PostFormProps {
  dark: boolean;
  onSubmit: (title: string, body: string) => Promise<void>;
}

export default function PostForm({ dark, onSubmit }: PostFormProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState<{ title?: string; body?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  /** Validate inputs and return true if everything is OK. */
  function validate(): boolean {
    const next: { title?: string; body?: string } = {};
    if (!title.trim()) next.title = "Title is required";
    if (!body.trim()) next.body = "Body is required";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit(title.trim(), body.trim());
      // Clear the form on success
      setTitle("");
      setBody("");
      setErrors({});
    } finally {
      setSubmitting(false);
    }
  }

  const inputBase = `
    w-full rounded-xl px-4 py-3 text-sm outline-none
    transition-all duration-200
    placeholder:text-gray-400
    focus:ring-2 focus:ring-offset-1
  `;

  const inputTheme = dark
    ? "bg-gray-800/80 border border-gray-700 text-gray-100 focus:ring-indigo-500 focus:border-indigo-500 focus:ring-offset-gray-900"
    : "bg-gray-50 border border-gray-200 text-gray-900 focus:ring-indigo-500 focus:border-indigo-400 focus:ring-offset-white";

  return (
    <form
      onSubmit={handleSubmit}
      className={`
        rounded-2xl p-6
        ${
          dark
            ? "bg-gray-800/40 border border-gray-700/50"
            : "bg-white border border-gray-200/60 shadow-lg shadow-gray-200/30"
        }
      `}
    >
      <h2
        className={`
          mb-5 text-lg font-semibold
          ${dark ? "text-gray-100" : "text-gray-900"}
        `}
      >
        📝 Create a New Post
      </h2>

      {/* Title */}
      <div className="mb-4">
        <label
          htmlFor="post-title"
          className={`mb-1.5 block text-xs font-medium uppercase tracking-wider ${dark ? "text-gray-400" : "text-gray-500"}`}
        >
          Title
        </label>
        <input
          id="post-title"
          type="text"
          placeholder="Enter post title…"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`${inputBase} ${inputTheme} ${errors.title ? "!border-red-500 !ring-red-500" : ""}`}
        />
        {errors.title && <p className="mt-1 text-xs text-red-500">{errors.title}</p>}
      </div>

      {/* Body */}
      <div className="mb-5">
        <label
          htmlFor="post-body"
          className={`mb-1.5 block text-xs font-medium uppercase tracking-wider ${dark ? "text-gray-400" : "text-gray-500"}`}
        >
          Body
        </label>
        <textarea
          id="post-body"
          rows={4}
          placeholder="Write your post content…"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className={`${inputBase} ${inputTheme} resize-none ${errors.body ? "!border-red-500 !ring-red-500" : ""}`}
        />
        {errors.body && <p className="mt-1 text-xs text-red-500">{errors.body}</p>}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={submitting}
        className={`
          w-full rounded-xl px-6 py-3 text-sm font-semibold text-white
          transition-all duration-300
          bg-gradient-to-r from-indigo-600 to-cyan-500
          hover:from-indigo-500 hover:to-cyan-400 hover:shadow-lg hover:shadow-indigo-500/30
          active:scale-[0.98]
          disabled:cursor-not-allowed disabled:opacity-60
        `}
      >
        {submitting ? (
          <span className="inline-flex items-center gap-2">
            <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
            </svg>
            Publishing…
          </span>
        ) : (
          "Publish Post"
        )}
      </button>
    </form>
  );
}
