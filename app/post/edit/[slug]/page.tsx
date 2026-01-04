
import PostForm from "@/components/post/PostForm";
import { getOnePost } from "@/query/posts";

import { currentUser } from "@clerk/nextjs/server";
import { notFound, redirect } from "next/navigation";
import React from "react";

const EditPostPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  const user = await currentUser();

  if (!user) {
    redirect("/");
  }

  const post = await getOnePost(slug);

  if (!post) {
    notFound();
  }

  if (post.authorId !== user.id) {
    redirect("/");
  }
  
  return (
    <main className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 py-12 md:py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Edit Post</h1>
          <p className="text-muted-foreground mt-2">Make changes to your article</p>
        </div>
        <PostForm isEditing={true} post={{id:post.id, title:post.title, description:post.description, content:post.content || "", slug:post.slug}} />
      </div>
    </main>
  );
};

export default EditPostPage;