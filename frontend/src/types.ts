/**
 * types.ts - Shared TypeScript interfaces for the application.
 */

/** Represents a blog post returned by the API. */
export interface Post {
  id: number;
  title: string;
  body: string;
}

/** Payload sent when creating a new post. */
export interface PostCreatePayload {
  title: string;
  body: string;
}

/** Shape of a toast notification shown to the user. */
export interface ToastMessage {
  id: number;
  text: string;
  type: "success" | "error";
}
