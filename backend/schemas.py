"""
schemas.py - Pydantic models for request/response validation.

Defines the data shapes used by the FastAPI endpoints:
  - PostBase:   shared fields (title, body) with validation
  - PostCreate: request body for creating a new post
  - Post:       full post representation including the generated id
"""

from pydantic import BaseModel, Field


class PostBase(BaseModel):
    """Base schema containing the common post fields."""

    title: str = Field(
        ...,
        min_length=1,
        max_length=200,
        description="Title of the blog post (required)",
    )
    body: str = Field(
        ...,
        min_length=1,
        max_length=5000,
        description="Body content of the blog post (required)",
    )


class PostCreate(PostBase):
    """Schema used for validating incoming POST requests."""

    pass


class Post(PostBase):
    """Schema representing a complete post, including its unique id."""

    id: int = Field(..., description="Unique identifier for the post")
