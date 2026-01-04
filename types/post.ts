export type Post = {
  id: string;
  title: string;
  description: string;
  slug: string;
  authorId: string;
  createdAt: Date;
  updatedAt: Date;
  content: string | null;
  author: {
    name: string;
  };
};

export type PostWithCounts = Post & {
  _count: {
    likes: number;
    comments: number;
    bookmarks: number;
  };
};

export type PostWithInteractions = PostWithCounts & {
  userLiked: boolean;
  userBookmarked: boolean;
  comments: Array<{
    id: string;
    content: string;
    createdAt: Date;
    user: {
      id: string;
      username: string;
      imageUrl: string;
      name: string;
    };
  }>;
};