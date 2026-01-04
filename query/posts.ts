import { prisma } from "@/prisma/client";
import { currentUser } from "@clerk/nextjs/server";
import { upsertUser } from "@/lib/user";

// Fetch all posts with author info and interaction counts
export const getAllPosts = async () => {
  try {
    const posts = await prisma.post.findMany({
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

    // Transform author data to match expected format
    return posts.map(post => ({
      ...post,
      author: {
        name: post.author.username || "Unknown Author",
      },
    }));
  } catch (error) {
    console.error("getAllPosts error:", error);
    return [];
  }
};

export default getAllPosts;

// Fetch a single post by slug with author info, comments, and interaction status
export const getOnePost = async (slug: string) => {
  try {
    const user = await currentUser();
    let dbUser = null;
    
    if (user) {
      dbUser = await upsertUser();
    }

    const post = await prisma.post.findUnique({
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

    if (!post) return null;

    // Get user's interaction status if logged in
    let userLiked = false;
    let userBookmarked = false;

    if (dbUser) {
      const [likeStatus, bookmarkStatus] = await Promise.all([
        prisma.like.findUnique({
          where: {
            userId_postId: {
              userId: dbUser.id,
              postId: post.id,
            },
          },
        }),
        prisma.bookmark.findUnique({
          where: {
            userId_postId: {
              userId: dbUser.id,
              postId: post.id,
            },
          },
        }),
      ]);

      userLiked = !!likeStatus;
      userBookmarked = !!bookmarkStatus;
    }

    // Transform author data and add interaction status
    return {
      ...post,
      author: {
        name: post.author.username || "Unknown Author",
      },
      userLiked,
      userBookmarked,
      comments: post.comments.map(comment => ({
        id: comment.id,
        content: comment.content,
        createdAt: comment.createdAt,
        user: {
          id: comment.user.id,
          username: comment.user.username,
          imageUrl: comment.user.imageUrl || '',
          name: comment.user.username || "Unknown User",
        },
      })),
    };
  } catch (error) {
    console.error("getOnePost error:", error);
    return null;
  }
};
