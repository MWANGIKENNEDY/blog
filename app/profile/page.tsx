import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import ProfileContent from '@/components/profile/profileContent';

// Dummy current user data
const getCurrentUserProfile = (userId: string) => {
  return {
    id: userId,
    name: 'John Doe', // In a real app, this would come from Clerk user data
    email: 'john.doe@example.com',
    bio: 'Passionate developer and tech enthusiast. I love writing about web development, programming best practices, and the latest tech trends.',
    location: 'New York, NY',
    website: 'https://johndoe.dev',
    joinedAt: new Date('2023-06-15'),
    followers: 456,
    following: 123,
    postsCount: 12,
    avatar: null
  };
};

// Dummy posts for current user
const getCurrentUserPosts = () => [
  {
    id: 1,
    title: "My Journey into Web Development",
    description: "How I transitioned from a different career into tech and what I learned along the way",
    slug: "my-journey-into-web-development",
    createdAt: new Date('2024-12-20'),
    likes: 28,
    comments: 5
  },
  {
    id: 2,
    title: "Building My First Full-Stack Application",
    description: "Lessons learned while creating a complete web application from scratch",
    slug: "building-my-first-fullstack-application",
    createdAt: new Date('2024-12-18'),
    likes: 34,
    comments: 8
  },
  {
    id: 3,
    title: "Why I Chose Next.js for My Projects",
    description: "Exploring the benefits of Next.js and why it's become my go-to framework",
    slug: "why-i-chose-nextjs-for-my-projects",
    createdAt: new Date('2024-12-15'),
    likes: 45,
    comments: 12
  }
];

const ProfilePage = async () => {
  const user = await currentUser();
  
  if (!user) {
    redirect('/sign-in');
  }

  const profileUser = getCurrentUserProfile(user.id);
  const userPosts = getCurrentUserPosts();

  return (
    <main className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <ProfileContent 
          user={profileUser} 
          posts={userPosts}
          isOwnProfile={true}
        />
      </div>
    </main>
  );
};

export default ProfilePage;