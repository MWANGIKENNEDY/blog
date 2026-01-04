"use server";

import { revalidatePath } from "next/cache";
import { currentUser } from "@clerk/nextjs/server";
import { slugify } from "@/lib/utils";
import { prisma } from "@/prisma/client";
import { upsertUser } from "@/lib/user";

export async function createPost(formdata: FormData) {
  try {
    const user = await currentUser();

    if (!user) {
      return {
        success: false,
        message: "You must be logged in to view this resource",
      };
    }

    // Ensure user exists in database
    const dbUser = await upsertUser();
    if (!dbUser) {
      return {
        success: false,
        message: "Failed to sync user to database",
      };
    }

    const title = formdata.get("title") as string;
    const description = formdata.get("description") as string;
    const content = formdata.get("content") as string;

    if (!title || !description || !content) {
      return {
        success: false,
        message: "All fields are required.",
      };
    }

    const slug = slugify(title);

    const existingPost = await prisma.post.findUnique({
      where: { slug },
    });

    if (existingPost) {
      return {
        success: false,
        message:
          "A post with that title already exists. Please try another one!",
      };
    }

    const newPost = await prisma.post.create({
      data: {
        title,
        description,
        content,
        slug,
        authorId: dbUser.id, // Use database user ID, not Clerk ID
      },
    });

    console.log(newPost);

    revalidatePath("/");
    revalidatePath(`/post/${slug}`);
    revalidatePath("/profile");

    return {
      success: true,
      message: "Post created successfully!",
      slug,
    };
  } catch (error) {
    console.error("createPost error:", error);
    return {
      success: false,
      message: "Failed to create post!",
    };
  }
}

export async function updatePost(postId: string, formdata: FormData) {
  try {
    const user = await currentUser();

    if (!user) {
      return {
        success: false,
        message: "You must be logged in to view this resource",
      };
    }

    // Ensure user exists in database
    const dbUser = await upsertUser();
    if (!dbUser) {
      return {
        success: false,
        message: "Failed to sync user to database",
      };
    }

    const title = formdata.get("title") as string;
    const description = formdata.get("description") as string;
    const content = formdata.get("content") as string;

    if (!title || !description || !content) {
      return {
        success: false,
        message: "All fields are required.",
      };
    }

    const slug = slugify(title);

    // Check if slug exists for another post
    const existingPost = await prisma.post.findFirst({
      where: {
        slug,
        NOT: {
          id: postId,
        },
      },
    });

    if (existingPost) {
      return {
        success: false,
        message:
          "A post with that title already exists. Please try another one!",
      };
    }

    const post = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!post) {
      return {
        success: false,
        message: "Post not found!",
      };
    }

    if (post.authorId !== dbUser.id) {
      return {
        success: false,
        message: "You can only edit your own posts",
      };
    }

    await prisma.post.update({
      where: { id: postId },
      data: {
        title,
        description,
        content,
        slug,
      },
    });

    revalidatePath("/");
    revalidatePath(`/post/${slug}`);
    revalidatePath("/profile");

    return {
      success: true,
      message: "Post updated successfully!",
      slug,
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "There was an error updating the post!",
    };
  }
}

export async function deletePost(postId: string) {
  try {
    const user = await currentUser();

    if (!user) {
      return {
        success: false,
        message: "You must be logged in to view this resource",
      };
    }

    // Ensure user exists in database
    const dbUser = await upsertUser();
    if (!dbUser) {
      return {
        success: false,
        message: "Failed to sync user to database",
      };
    }

    const existingPost = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!existingPost) {
      return {
        success: false,
        message: "Post not found!",
      };
    }

    if (existingPost.authorId !== dbUser.id) {
      return {
        success: false,
        message: "You can only delete your own posts",
      };
    }

    await prisma.post.delete({
      where: { id: postId },
    });

    revalidatePath("/");
    revalidatePath("/profile");

    return {
      success: true,
      message: "Post deleted successfully!",
    };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      message: "There was an error deleting that post!",
    };
  }
}

// =========================
// LIKE ACTIONS
// =========================

export async function toggleLike(postId: string) {
  try {
    const user = await currentUser();

    if (!user) {
      return {
        success: false,
        message: "You must be logged in to like posts",
      };
    }

    // Ensure user exists in database
    const dbUser = await upsertUser();
    if (!dbUser) {
      return {
        success: false,
        message: "Failed to sync user to database",
      };
    }

    // Check if post exists
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!post) {
      return {
        success: false,
        message: "Post not found!",
      };
    }

    // Check if user already liked the post
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: dbUser.id,
          postId: postId,
        },
      },
    });

    if (existingLike) {
      // Unlike the post
      await prisma.like.delete({
        where: {
          userId_postId: {
            userId: dbUser.id,
            postId: postId,
          },
        },
      });

      revalidatePath(`/post/${post.slug}`);
      revalidatePath("/");

      return {
        success: true,
        message: "Post unliked!",
        liked: false,
      };
    } else {
      // Like the post
      await prisma.like.create({
        data: {
          userId: dbUser.id,
          postId: postId,
        },
      });

      revalidatePath(`/post/${post.slug}`);
      revalidatePath("/");

      return {
        success: true,
        message: "Post liked!",
        liked: true,
      };
    }
  } catch (error) {
    console.error("toggleLike error:", error);
    return {
      success: false,
      message: "Failed to toggle like!",
    };
  }
}

// =========================
// BOOKMARK ACTIONS
// =========================

export async function toggleBookmark(postId: string) {
  try {
    const user = await currentUser();

    if (!user) {
      return {
        success: false,
        message: "You must be logged in to bookmark posts",
      };
    }

    // Ensure user exists in database
    const dbUser = await upsertUser();
    if (!dbUser) {
      return {
        success: false,
        message: "Failed to sync user to database",
      };
    }

    // Check if post exists
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!post) {
      return {
        success: false,
        message: "Post not found!",
      };
    }

    // Check if user already bookmarked the post
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        userId_postId: {
          userId: dbUser.id,
          postId: postId,
        },
      },
    });

    if (existingBookmark) {
      // Remove bookmark
      await prisma.bookmark.delete({
        where: {
          userId_postId: {
            userId: dbUser.id,
            postId: postId,
          },
        },
      });

      revalidatePath(`/post/${post.slug}`);
      revalidatePath("/profile");

      return {
        success: true,
        message: "Bookmark removed!",
        bookmarked: false,
      };
    } else {
      // Add bookmark
      await prisma.bookmark.create({
        data: {
          userId: dbUser.id,
          postId: postId,
        },
      });

      revalidatePath(`/post/${post.slug}`);
      revalidatePath("/profile");

      return {
        success: true,
        message: "Post bookmarked!",
        bookmarked: true,
      };
    }
  } catch (error) {
    console.error("toggleBookmark error:", error);
    return {
      success: false,
      message: "Failed to toggle bookmark!",
    };
  }
}

// =========================
// COMMENT ACTIONS
// =========================

export async function addComment(postId: string, content: string) {
  try {
    const user = await currentUser();

    if (!user) {
      return {
        success: false,
        message: "You must be logged in to comment",
      };
    }

    // Ensure user exists in database
    const dbUser = await upsertUser();
    if (!dbUser) {
      return {
        success: false,
        message: "Failed to sync user to database",
      };
    }

    if (!content || content.trim().length === 0) {
      return {
        success: false,
        message: "Comment content is required",
      };
    }

    if (content.trim().length > 1000) {
      return {
        success: false,
        message: "Comment is too long (max 1000 characters)",
      };
    }

    // Check if post exists
    const post = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!post) {
      return {
        success: false,
        message: "Post not found!",
      };
    }

    // Create comment
    await prisma.comment.create({
      data: {
        content: content.trim(),
        userId: dbUser.id,
        postId: postId,
      },
    });

    revalidatePath(`/post/${post.slug}`);

    return {
      success: true,
      message: "Comment added successfully!",
    };
  } catch (error) {
    console.error("addComment error:", error);
    return {
      success: false,
      message: "Failed to add comment!",
    };
  }
}

export async function deleteComment(commentId: string) {
  try {
    const user = await currentUser();

    if (!user) {
      return {
        success: false,
        message: "You must be logged in to delete comments",
      };
    }

    // Ensure user exists in database
    const dbUser = await upsertUser();
    if (!dbUser) {
      return {
        success: false,
        message: "Failed to sync user to database",
      };
    }

    // Find the comment and check ownership
    const comment = await prisma.comment.findUnique({
      where: { id: commentId },
      include: {
        post: true,
      },
    });

    if (!comment) {
      return {
        success: false,
        message: "Comment not found!",
      };
    }

    if (comment.userId !== dbUser.id) {
      return {
        success: false,
        message: "You can only delete your own comments",
      };
    }

    // Delete comment
    await prisma.comment.delete({
      where: { id: commentId },
    });

    revalidatePath(`/post/${comment.post.slug}`);

    return {
      success: true,
      message: "Comment deleted successfully!",
    };
  } catch (error) {
    console.error("deleteComment error:", error);
    return {
      success: false,
      message: "Failed to delete comment!",
    };
  }
}