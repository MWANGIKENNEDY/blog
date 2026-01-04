"use server";

import { prisma } from "@/prisma/client";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { upsertUser } from "@/lib/user";

/* =========================USERS========================= */

// Get user by Clerk ID
export const getUserByClerkId = async (clerkId: string) => {
  try {
    return await prisma.user.findUnique({
      where: { clerkId },
    });
  } catch (error) {
    console.error("Error getting user by Clerk ID:", error);
    return null;
  }
};

// Get author profile with followers count
export const getAuthorProfile = async (userId: string) => {
  try {
    return await prisma.user.findUnique({
      where: { id: userId },
      include: {
        _count: {
          select: {
            followers: true,
            following: true,
            posts: true,
          },
        },
      },
    });
  } catch (error) {
    console.error("Error getting author profile:", error);
    return null;
  }
};

/* =========================POSTS========================= */

// Get all posts (feed)
export const getAllPosts = async () => {
  try {
    return await prisma.post.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            imageUrl: true,
          },
        },
        _count: {
          select: {
            likes: true,
            comments: true,
            bookmarks: true,
          },
        },
      },
    });
  } catch (error) {
    console.error("Error getting all posts:", error);
    return [];
  }
};

// Get single post by ID
export const getPostById = async (postId: string) => {
  try {
    return await prisma.post.findUnique({
      where: { id: postId },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            imageUrl: true,
          },
        },
        comments: {
          orderBy: { createdAt: "desc" },
          include: {
            user: {
              select: {
                username: true,
                imageUrl: true,
              },
            },
          },
        },
        _count: {
          select: {
            likes: true,
            comments: true,
          },
        },
      },
    });
  } catch (error) {
    console.error("Error getting post by ID:", error);
    return null;
  }
};

// Get single post by slug
export const getPostBySlug = async (slug: string) => {
  try {
    return await prisma.post.findUnique({
      where: { slug },
      include: {
        author: {
          select: {
            id: true,
            username: true,
            imageUrl: true,
          },
        },
        comments: {
          orderBy: { createdAt: "desc" },
          include: {
            user: {
              select: {
                id: true,
                username: true,
                imageUrl: true,
              },
            },
          },
        },
        _count: {
          select: {
            likes: true,
            comments: true,
            bookmarks: true,
          },
        },
      },
    });
  } catch (error) {
    console.error("Error getting post by slug:", error);
    return null;
  }
};

// Create post
export const createPost = async (
  title: string,
  description: string,
  content: string,
  slug: string
) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to create a post" };
    }

    // Ensure user exists in database
    await upsertUser();

    // Get user from database
    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "Failed to sync user to database" };
    }

    // Check if slug already exists
    const existingPost = await prisma.post.findUnique({
      where: { slug },
    });

    if (existingPost) {
      return { success: false, message: "A post with this title already exists" };
    }

    const post = await prisma.post.create({
      data: {
        title,
        description,
        content,
        slug,
        authorId: dbUser.id,
      },
    });

    revalidatePath("/");
    revalidatePath(`/post/${slug}`);
    
    return { success: true, message: "Post created successfully", post };
  } catch (error) {
    console.error("Error creating post:", error);
    return { success: false, message: "Failed to create post" };
  }
};

// Update post
export const updatePost = async (
  postId: string,
  title: string,
  description: string,
  content: string,
  slug: string
) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to update a post" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    // Check if post exists and user owns it
    const existingPost = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!existingPost) {
      return { success: false, message: "Post not found" };
    }

    if (existingPost.authorId !== dbUser.id) {
      return { success: false, message: "You can only edit your own posts" };
    }

    // Check if new slug conflicts with another post
    if (slug !== existingPost.slug) {
      const slugExists = await prisma.post.findUnique({
        where: { slug },
      });

      if (slugExists) {
        return { success: false, message: "A post with this title already exists" };
      }
    }

    const updatedPost = await prisma.post.update({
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
    
    return { success: true, message: "Post updated successfully", post: updatedPost };
  } catch (error) {
    console.error("Error updating post:", error);
    return { success: false, message: "Failed to update post" };
  }
};

// Delete post
export const deletePost = async (postId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to delete a post" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    const existingPost = await prisma.post.findUnique({
      where: { id: postId },
    });

    if (!existingPost) {
      return { success: false, message: "Post not found" };
    }

    if (existingPost.authorId !== dbUser.id) {
      return { success: false, message: "You can only delete your own posts" };
    }

    await prisma.post.delete({
      where: { id: postId },
    });

    revalidatePath("/");
    
    return { success: true, message: "Post deleted successfully" };
  } catch (error) {
    console.error("Error deleting post:", error);
    return { success: false, message: "Failed to delete post" };
  }
};

/* =========================LIKES========================= */

// Like a post
export const likePost = async (postId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to like a post" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    // Check if already liked
    const existingLike = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: dbUser.id,
          postId,
        },
      },
    });

    if (existingLike) {
      return { success: false, message: "You already liked this post" };
    }

    await prisma.like.create({
      data: {
        userId: dbUser.id,
        postId,
      },
    });

    revalidatePath(`/post/${postId}`);
    
    return { success: true, message: "Post liked successfully" };
  } catch (error) {
    console.error("Error liking post:", error);
    return { success: false, message: "Failed to like post" };
  }
};

// Unlike a post
export const unlikePost = async (postId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to unlike a post" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    await prisma.like.delete({
      where: {
        userId_postId: {
          userId: dbUser.id,
          postId,
        },
      },
    });

    revalidatePath(`/post/${postId}`);
    
    return { success: true, message: "Post unliked successfully" };
  } catch (error) {
    console.error("Error unliking post:", error);
    return { success: false, message: "Failed to unlike post" };
  }
};

// Check if user liked post
export const hasLikedPost = async (postId: string) => {
  try {
    const user = await currentUser();
    if (!user) return false;

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) return false;

    const like = await prisma.like.findUnique({
      where: {
        userId_postId: {
          userId: dbUser.id,
          postId,
        },
      },
    });

    return !!like;
  } catch (error) {
    console.error("Error checking if user liked post:", error);
    return false;
  }
};

/* =========================BOOKMARKS========================= */

// Bookmark post
export const bookmarkPost = async (postId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to bookmark a post" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    // Check if already bookmarked
    const existingBookmark = await prisma.bookmark.findUnique({
      where: {
        userId_postId: {
          userId: dbUser.id,
          postId,
        },
      },
    });

    if (existingBookmark) {
      return { success: false, message: "You already bookmarked this post" };
    }

    await prisma.bookmark.create({
      data: {
        userId: dbUser.id,
        postId,
      },
    });

    revalidatePath(`/post/${postId}`);
    
    return { success: true, message: "Post bookmarked successfully" };
  } catch (error) {
    console.error("Error bookmarking post:", error);
    return { success: false, message: "Failed to bookmark post" };
  }
};

// Remove bookmark
export const removeBookmark = async (postId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to remove bookmark" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    await prisma.bookmark.delete({
      where: {
        userId_postId: {
          userId: dbUser.id,
          postId,
        },
      },
    });

    revalidatePath(`/post/${postId}`);
    
    return { success: true, message: "Bookmark removed successfully" };
  } catch (error) {
    console.error("Error removing bookmark:", error);
    return { success: false, message: "Failed to remove bookmark" };
  }
};

// Get user's bookmarks
export const getUserBookmarks = async () => {
  try {
    const user = await currentUser();
    if (!user) return [];

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) return [];

    return await prisma.bookmark.findMany({
      where: { userId: dbUser.id },
      include: {
        post: {
          include: {
            author: {
              select: {
                username: true,
                imageUrl: true,
              },
            },
            _count: {
              select: {
                likes: true,
                comments: true,
              },
            },
          },
        },
      },
      orderBy: { post: { createdAt: "desc" } },
    });
  } catch (error) {
    console.error("Error getting user bookmarks:", error);
    return [];
  }
};

/* =========================COMMENTS========================= */

// Add comment
export const addComment = async (postId: string, content: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to comment" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    const comment = await prisma.comment.create({
      data: {
        content,
        userId: dbUser.id,
        postId,
      },
      include: {
        user: {
          select: {
            username: true,
            imageUrl: true,
          },
        },
      },
    });

    revalidatePath(`/post/${postId}`);
    
    return { success: true, message: "Comment added successfully", comment };
  } catch (error) {
    console.error("Error adding comment:", error);
    return { success: false, message: "Failed to add comment" };
  }
};

// Delete comment
export const deleteComment = async (commentId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to delete a comment" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    const deletedComment = await prisma.comment.deleteMany({
      where: {
        id: commentId,
        userId: dbUser.id, // Prevents deleting others' comments
      },
    });

    if (deletedComment.count === 0) {
      return { success: false, message: "Comment not found or you don't have permission to delete it" };
    }

    revalidatePath("/");
    
    return { success: true, message: "Comment deleted successfully" };
  } catch (error) {
    console.error("Error deleting comment:", error);
    return { success: false, message: "Failed to delete comment" };
  }
};

/* =========================FOLLOWS========================= */

// Follow user
export const followUser = async (followingId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to follow users" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    if (dbUser.id === followingId) {
      return { success: false, message: "You cannot follow yourself" };
    }

    // Check if already following
    const existingFollow = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: dbUser.id,
          followingId,
        },
      },
    });

    if (existingFollow) {
      return { success: false, message: "You are already following this user" };
    }

    await prisma.follow.create({
      data: {
        followerId: dbUser.id,
        followingId,
      },
    });

    revalidatePath(`/profile/${followingId}`);
    
    return { success: true, message: "User followed successfully" };
  } catch (error) {
    console.error("Error following user:", error);
    return { success: false, message: "Failed to follow user" };
  }
};

// Unfollow user
export const unfollowUser = async (followingId: string) => {
  try {
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "You must be logged in to unfollow users" };
    }

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User not found in database" };
    }

    await prisma.follow.delete({
      where: {
        followerId_followingId: {
          followerId: dbUser.id,
          followingId,
        },
      },
    });

    revalidatePath(`/profile/${followingId}`);
    
    return { success: true, message: "User unfollowed successfully" };
  } catch (error) {
    console.error("Error unfollowing user:", error);
    return { success: false, message: "Failed to unfollow user" };
  }
};

// Check follow status
export const isFollowing = async (followingId: string) => {
  try {
    const user = await currentUser();
    if (!user) return false;

    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) return false;

    const follow = await prisma.follow.findUnique({
      where: {
        followerId_followingId: {
          followerId: dbUser.id,
          followingId,
        },
      },
    });

    return !!follow;
  } catch (error) {
    console.error("Error checking follow status:", error);
    return false;
  }
};

// Get followers
export const getFollowers = async (userId: string) => {
  try {
    return await prisma.follow.findMany({
      where: { followingId: userId },
      include: {
        follower: {
          select: {
            id: true,
            username: true,
            imageUrl: true,
          },
        },
      },
    });
  } catch (error) {
    console.error("Error getting followers:", error);
    return [];
  }
};

// Get following
export const getFollowing = async (userId: string) => {
  try {
    return await prisma.follow.findMany({
      where: { followerId: userId },
      include: {
        following: {
          select: {
            id: true,
            username: true,
            imageUrl: true,
          },
        },
      },
    });
  } catch (error) {
    console.error("Error getting following:", error);
    return [];
  }
};