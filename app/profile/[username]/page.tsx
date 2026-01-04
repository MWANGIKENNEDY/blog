import { notFound } from 'next/navigation';
import ProfileContent from '@/components/profile/profileContent';
import { currentUser } from '@clerk/nextjs/server';

// Dummy user data
const dummyUsers = {
  'sarah-johnson': {
    id: 'user_2abc123def456',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@example.com',
    bio: 'Full-stack developer passionate about React, TypeScript, and modern web technologies. I love sharing knowledge and helping others learn to code.',
    location: 'San Francisco, CA',
    website: 'https://sarahjohnson.dev',
    joinedAt: new Date('2023-01-15'),
    followers: 1234,
    following: 567,
    postsCount: 23,
    avatar: null
  },
  'mike-chen': {
    id: 'user_2xyz789ghi012',
    name: 'Mike Chen',
    email: 'mike.chen@example.com',
    bio: 'Senior Software Engineer at TechCorp. Specializing in scalable backend systems and cloud architecture. Coffee enthusiast ☕',
    location: 'Seattle, WA',
    website: 'https://mikechen.tech',
    joinedAt: new Date('2022-08-20'),
    followers: 892,
    following: 234,
    postsCount: 18,
    avatar: null
  },
  'emily-rodriguez': {
    id: 'user_2mno345pqr678',
    name: 'Emily Rodriguez',
    email: 'emily.rodriguez@example.com',
    bio: 'UI/UX Designer turned Frontend Developer. Creating beautiful and accessible web experiences. Design systems advocate.',
    location: 'Austin, TX',
    website: 'https://emilyrodriguez.design',
    joinedAt: new Date('2023-03-10'),
    followers: 2156,
    following: 445,
    postsCount: 31,
    avatar: null
  }
};

// Dummy posts for each user
const dummyUserPosts = {
  'sarah-johnson': [
    {
      id: 1,
      title: "Getting Started with Next.js 16: A Complete Guide",
      description: "Explore the latest features and improvements in Next.js 16",
      slug: "getting-started-with-nextjs-16-complete-guide",
      createdAt: new Date('2024-12-15'),
      likes: 42,
      comments: 8
    },
    {
      id: 2,
      title: "React Server Components: A Deep Dive",
      description: "Understanding the benefits and use cases of Server Components",
      slug: "react-server-components-deep-dive",
      createdAt: new Date('2024-12-10'),
      likes: 38,
      comments: 12
    }
  ],
  'mike-chen': [
    {
      id: 3,
      title: "Building Scalable APIs with Node.js and TypeScript",
      description: "Best practices for creating robust, type-safe APIs",
      slug: "building-scalable-apis-nodejs-typescript",
      createdAt: new Date('2024-12-12'),
      likes: 56,
      comments: 15
    }
  ],
  'emily-rodriguez': [
    {
      id: 4,
      title: "Building Accessible Web Applications: A Developer's Guide",
      description: "Creating inclusive web applications that work for everyone",
      slug: "building-accessible-web-applications-guide",
      createdAt: new Date('2024-12-08'),
      likes: 73,
      comments: 22
    }
  ]
};

interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

const ProfilePage = async ({ params }: ProfilePageProps) => {
  const { username } = await params;
  const user = await currentUser();
  
  const profileUser = dummyUsers[username as keyof typeof dummyUsers];
  const userPosts = dummyUserPosts[username as keyof typeof dummyUserPosts] || [];
  
  if (!profileUser) {
    notFound();
  }

  const isOwnProfile = user?.id === profileUser.id;

  return (
    <main className="min-h-screen bg-zinc-50/50 dark:bg-zinc-950 py-12 md:py-20">
      <div className="container mx-auto px-4">
        <ProfileContent 
          user={profileUser} 
          posts={userPosts}
          isOwnProfile={isOwnProfile}
        />
      </div>
    </main>
  );
};

export default ProfilePage;