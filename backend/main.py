"""
main.py - FastAPI server for the Mini Blog Post Manager.

Features:
  - In-memory storage using a Python list (no database required)
  - CRUD endpoints: GET /posts, POST /posts, DELETE /posts/{id}
  - CORS enabled for the React frontend (http://localhost:5173)
  - Pydantic validation for all request bodies
  - Proper HTTP status codes and error handling

Run with:
  uvicorn main:app --reload
"""

from fastapi import FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware

from schemas import PostCreate, Post

# ---------------------------------------------------------------------------
# Application setup
# ---------------------------------------------------------------------------

app = FastAPI(
    title="Mini Blog Post Manager API",
    description="A lightweight blog post CRUD API with in-memory storage.",
    version="1.0.0",
)

# Allow the React dev server to make cross-origin requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------------------------------------------------------------------
# In-memory storage
# ---------------------------------------------------------------------------

# Seed the store with one example post so the UI isn't empty on first load
posts: list[dict] = [
    {
        "id": 1,
        "title": "Hello World",
        "body": "My first post",
    }
]

# Counter used to generate unique, incrementing post ids
_next_id: int = 2


# ---------------------------------------------------------------------------
# API Endpoints
# ---------------------------------------------------------------------------


@app.get(
    "/posts",
    response_model=list[Post],
    status_code=status.HTTP_200_OK,
    summary="Retrieve all posts",
)
def get_posts():
    """Return every post currently stored in memory."""
    return posts


@app.post(
    "/posts",
    response_model=Post,
    status_code=status.HTTP_201_CREATED,
    summary="Create a new post",
)
def create_post(post: PostCreate):
    """
    Validate the incoming payload, assign a unique id, persist the post
    in-memory, and return the newly created post.
    """
    global _next_id

    new_post = {
        "id": _next_id,
        "title": post.title,
        "body": post.body,
    }
    _next_id += 1
    posts.append(new_post)
    return new_post


@app.delete(
    "/posts/{post_id}",
    status_code=status.HTTP_200_OK,
    summary="Delete a post by id",
)
def delete_post(post_id: int):
    """
    Look up a post by its id.  If found, remove it from the list and
    return a success message.  Otherwise raise a 404 error.
    """
    for index, post in enumerate(posts):
        if post["id"] == post_id:
            posts.pop(index)
            return {"message": f"Post {post_id} deleted successfully"}

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail=f"Post with id {post_id} not found",
    )
