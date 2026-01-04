import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import Link from "next/link";
import { Post } from '@/types/post';
import { Heart, MessageCircle } from "lucide-react";

interface PostCardProps {
  post: Post & {
    _count?: {
      likes: number;
      comments: number;
      bookmarks: number;
    };
  };
}

const PostCard = ({ post }: PostCardProps) => {
  return (
    <Link href={`/post/${post.slug}`} className="block h-full group">
      <Card className="h-full flex flex-col transition-all duration-300 hover:shadow-lg hover:border-primary/20 dark:hover:border-primary/20">
        <CardHeader className="pb-3">
          <CardTitle className="text-xl md:text-2xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
            {post.title}
          </CardTitle>
          <div className="flex items-center text-sm text-muted-foreground gap-2 pt-2">
            <span className="font-medium">{post.author.name}</span>
            <span>•</span>
            <span>{new Date(post.createdAt).toLocaleDateString(undefined, {
              dateStyle: 'medium'
            })}</span>
          </div>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="text-muted-foreground leading-relaxed line-clamp-3">
            {post.description}
          </p>
        </CardContent>
        <CardFooter className="pt-0 flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            {post._count && (
              <>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>{post._count.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MessageCircle className="w-4 h-4" />
                  <span>{post._count.comments}</span>
                </div>
              </>
            )}
          </div>
          <p className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
            Read Article
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default PostCard;