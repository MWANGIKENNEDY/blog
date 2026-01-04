import PostContent from '@/components/post/postContent';
import { getOnePost } from '@/query/posts';
import { currentUser } from '@clerk/nextjs/server';
import { notFound } from 'next/navigation';
import { upsertUser } from '@/lib/user';

const SinglePostPage = async ({params}:{params:Promise<{slug:string}>}) => {
  const { slug } = await params;
  const post = await getOnePost(slug);

  if (!post) {
    notFound();
  }

  const user = await currentUser();
  let isAuthor = false;

  if (user) {
    const dbUser = await upsertUser();
    isAuthor = dbUser?.id === post.authorId;
  }

  return (
    <main className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <PostContent postcontent={post} isAuthor={isAuthor} />
      </div>
    </main>
  );
};

export default SinglePostPage;