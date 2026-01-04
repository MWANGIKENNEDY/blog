import { Edit, Trash2, Heart, Bookmark, MessageCircle, User, Send } from "lucide-react";
import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import Link from "next/link";
import PostDeleteButton from "./postDeleteButton";
import { Post } from "@/types/post";
import { toggleLike, toggleBookmark, addComment, deleteComment } from "@/actions/post";
import { currentUser } from "@clerk/nextjs/server";

interface PostContentProps {
  postcontent: Post & {
    _count: {
      likes: number;
      comments: number;
      bookmarks: number;
    };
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
  isAuthor: boolean;
}

const PostContent = ({ postcontent, isAuthor }: PostContentProps) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight lg:text-6xl">
          {postcontent.title}
        </h1>
        <div className="flex items-center justify-center space-x-4 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Link 
              href={`/profile/${postcontent.author.name.toLowerCase().replace(' ', '-')}`}
              className="font-medium text-foreground hover:text-primary transition-colors"
            >
              {postcontent.author.name}
            </Link>
          </div>
          <span>•</span>
          <time dateTime={new Date(postcontent.createdAt).toISOString()}>
            {new Date(postcontent.createdAt).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </time>
        </div>
      </div>

      <div className="prose prose-zinc dark:prose-invert max-w-none">
        <p className="lead text-xl text-muted-foreground mb-8 text-center max-w-2xl mx-auto italic">
          {postcontent.description}
        </p>
        <div className="whitespace-pre-wrap leading-relaxed text-lg">
          {postcontent.content || "No content available."}
        </div>
      </div>

      {/* Like and Bookmark Buttons */}
      <div className="flex items-center justify-between pt-8 border-t">
        <div className="flex items-center gap-4">
          <form action={async () => {
            'use server';
            await toggleLike(postcontent.id);
          }}>
            <Button 
              type="submit"
              variant="ghost" 
              size="sm" 
              className={`gap-2 transition-colors ${
                postcontent.userLiked 
                  ? 'text-red-500 hover:text-red-600' 
                  : 'hover:text-red-500'
              }`}
            >
              <Heart className={`w-5 h-5 ${postcontent.userLiked ? 'fill-current' : ''}`} />
              <span>{postcontent._count.likes} likes</span>
            </Button>
          </form>
          
          <form action={async () => {
            'use server';
            await toggleBookmark(postcontent.id);
          }}>
            <Button 
              type="submit"
              variant="ghost" 
              size="sm" 
              className={`gap-2 transition-colors ${
                postcontent.userBookmarked 
                  ? 'text-blue-500 hover:text-blue-600' 
                  : 'hover:text-blue-500'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${postcontent.userBookmarked ? 'fill-current' : ''}`} />
              <span>{postcontent.userBookmarked ? 'Saved' : 'Save'}</span>
            </Button>
          </form>
          
          <Button variant="ghost" size="sm" className="gap-2">
            <MessageCircle className="w-5 h-5" />
            <span>{postcontent._count.comments} comments</span>
          </Button>
        </div>

        {isAuthor && (
          <div className="flex gap-3">
            <Button asChild variant="outline">
              <Link href={`/post/edit/${postcontent.slug}`}>
                <Edit className="w-4 h-4 mr-2" />
                Edit Post
              </Link>
            </Button>
            <PostDeleteButton postId={postcontent.id} />
          </div>
        )}
      </div>

      {/* Comments Section */}
      <div className="space-y-6 pt-8">
        <h3 className="text-2xl font-bold">Comments ({postcontent._count.comments})</h3>
        
        {/* Add Comment Form */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Add a comment</CardTitle>
          </CardHeader>
          <CardContent>
            <form action={async (formData: FormData) => {
              'use server';
              const content = formData.get('content') as string;
              await addComment(postcontent.id, content);
            }} className="space-y-4">
              <Textarea 
                name="content"
                placeholder="Share your thoughts about this post..."
                className="min-h-[100px] resize-none"
                required
                maxLength={1000}
              />
              <div className="flex justify-end">
                <Button type="submit" className="gap-2">
                  <Send className="w-4 h-4" />
                  Post Comment
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Comments List */}
        <div className="space-y-4">
          {postcontent.comments.length === 0 ? (
            <Card className="text-center py-8">
              <CardContent>
                <MessageCircle className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground">No comments yet. Be the first to share your thoughts!</p>
              </CardContent>
            </Card>
          ) : (
            postcontent.comments.map((comment) => (
              <CommentCard 
                key={comment.id} 
                comment={comment} 
                postId={postcontent.id}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Separate component for individual comments
const CommentCard = async ({ 
  comment, 
  postId 
}: { 
  comment: {
    id: string;
    content: string;
    createdAt: Date;
    user: {
      id: string;
      username: string;
      imageUrl: string;
      name: string;
    };
  };
  postId: string;
}) => {
  const user = await currentUser();
  const isCommentAuthor = user?.id === comment.user.id;

  return (
    <Card className="transition-all hover:shadow-md">
      <CardContent className="pt-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center overflow-hidden">
            {comment.user.imageUrl ? (
              <img 
                src={comment.user.imageUrl} 
                alt={comment.user.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <User className="w-5 h-5 text-primary" />
            )}
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Link 
                  href={`/profile/${comment.user.name.toLowerCase().replace(' ', '-')}`}
                  className="font-semibold hover:text-primary transition-colors"
                >
                  {comment.user.name}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {comment.createdAt.toLocaleDateString(undefined, {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
              {isCommentAuthor && (
                <form action={async () => {
                  'use server';
                  await deleteComment(comment.id);
                }}>
                  <Button 
                    type="submit"
                    variant="ghost" 
                    size="sm" 
                    className="text-destructive hover:text-destructive/80"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </form>
              )}
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {comment.content}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PostContent;