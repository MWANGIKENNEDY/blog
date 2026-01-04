import React from "react";
import PostForm from "@/components/post/PostForm";

const CreatePostPage = () => {
  return (
    <main className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Create New Post</h1>
          <p className="text-muted-foreground mt-2">Share your thoughts with the world</p>
        </div>
        <PostForm />
      </div>
    </main>
  );
};

export default CreatePostPage;