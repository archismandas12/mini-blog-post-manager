/**
 * api.ts - Axios HTTP client and API helper functions.
 *
 * Centralises all backend communication so components never call
 * axios directly.  The base URL points at the FastAPI dev server.
 */

import axios from "axios";
import type { Post, PostCreatePayload } from "./types";

/** Pre-configured axios instance pointing at the backend. */
const client = axios.create({
  baseURL: "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
});

/** Fetch every post from the backend. */
export async function fetchPosts(): Promise<Post[]> {
  const { data } = await client.get<Post[]>("/posts");
  return data;
}

/** Create a new post and return the full post object (with id). */
export async function createPost(payload: PostCreatePayload): Promise<Post> {
  const { data } = await client.post<Post>("/posts", payload);
  return data;
}

/** Delete a post by its id. */
export async function deletePost(id: number): Promise<void> {
  await client.delete(`/posts/${id}`);
}
