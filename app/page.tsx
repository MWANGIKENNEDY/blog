
import Link from "next/link";
import PostList from "@/components/post/postList";
import { Button } from "@/components/ui/button";
import { getAllPosts } from "@/query/posts";

export default async function Home() {

  const posts = await getAllPosts();
  
  return (
    <main className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 py-12 md:py-20 lg:py-24">
        <section className="text-center space-y-6 max-w-3xl mx-auto mb-16 md:mb-24">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-500 dark:from-zinc-100 dark:to-zinc-500">
            Thoughts, Stories & Ideas
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
            A space for exploring technology, design, and the future of the web.
          </p>
        </section>

        {posts.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] text-center space-y-6 border-2 border-dashed rounded-xl p-12 bg-card/50">
            <div className="bg-primary/10 rounded-full p-6 text-primary">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-12 h-12"
              >
                <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
            </div>
            <div className="space-y-2 max-w-sm">
              <h2 className="text-2xl font-semibold tracking-tight">
                No posts yet
              </h2>
              <p className="text-muted-foreground">
                The blog is empty. Be the first to publish a thought-provoking article.
              </p>
            </div>
            <Link href="/post/create">
              <Button size="lg" className="rounded-full px-8">Create Post</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex items-center justify-between pb-4 border-b">
              <h2 className="text-2xl font-semibold tracking-tight">Latest Posts</h2>
              <span className="text-muted-foreground text-sm">{posts.length} articles</span>
            </div>
            <PostList posts={posts} />
          </div>
        )}
      </div>
    </main>
  );
}
