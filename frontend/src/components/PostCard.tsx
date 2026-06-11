/**
 * PostCard.tsx - Individual post card with delete functionality.
 *
 * Renders the post title and body inside a styled card with a subtle
 * hover lift effect.  The delete button shows a trash-can icon.
 */

import type { Post } from "../types";

interface PostCardProps {
  post: Post;
  dark: boolean;
  onDelete: (id: number) => void;
}

export default function PostCard({ post, dark, onDelete }: PostCardProps) {
  return (
    <article
      className={`
        group relative overflow-hidden rounded-2xl p-6
        transition-all duration-300 ease-out
        hover:-translate-y-1 hover:shadow-xl
        ${
          dark
            ? "bg-gray-800/60 border border-gray-700/50 shadow-lg shadow-black/20 hover:shadow-indigo-500/10 hover:border-gray-600/50"
            : "bg-white border border-gray-200/60 shadow-lg shadow-gray-200/50 hover:shadow-indigo-500/10 hover:border-indigo-200/60"
        }
      `}
    >
      {/* Decorative gradient accent bar at the top */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Post content */}
      <h2
        className={`
          mb-2 text-lg font-semibold leading-snug
          ${dark ? "text-gray-100" : "text-gray-900"}
        `}
      >
        {post.title}
      </h2>
      <p
        className={`
          mb-5 text-sm leading-relaxed
          ${dark ? "text-gray-400" : "text-gray-600"}
        `}
      >
        {post.body}
      </p>

      {/* Delete button */}
      <button
        onClick={() => onDelete(post.id)}
        className={`
          inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium
          transition-all duration-200
          ${
            dark
              ? "bg-red-500/10 text-red-400 hover:bg-red-500/25 hover:text-red-300"
              : "bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
          }
        `}
      >
        {/* Trash icon */}
        <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
            clipRule="evenodd"
          />
        </svg>
        Delete
      </button>
    </article>
  );
}
