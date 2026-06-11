/**
 * PostList.tsx - Renders the list of posts or an empty-state message.
 *
 * Lays posts out in a responsive grid and shows a friendly illustration
 * when there are no posts yet.
 */

import type { Post } from "../types";
import PostCard from "./PostCard";

interface PostListProps {
  posts: Post[];
  dark: boolean;
  onDelete: (id: number) => void;
}

export default function PostList({ posts, dark, onDelete }: PostListProps) {
  if (posts.length === 0) {
    return (
      <div
        className={`
          flex flex-col items-center justify-center rounded-2xl py-16
          ${dark ? "bg-gray-800/30 border border-gray-700/40" : "bg-gray-50 border border-gray-200/60"}
        `}
      >
        <span className="text-5xl">📭</span>
        <h3 className={`mt-4 text-lg font-semibold ${dark ? "text-gray-300" : "text-gray-700"}`}>
          No posts yet
        </h3>
        <p className={`mt-1 text-sm ${dark ? "text-gray-500" : "text-gray-400"}`}>
          Create your first post using the form above!
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} dark={dark} onDelete={onDelete} />
      ))}
    </div>
  );
}
