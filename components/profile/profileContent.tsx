import React from 'react';
import { 
  User, 
  MapPin, 
  Globe, 
  Calendar, 
  Users, 
  UserPlus, 
  FileText,
  Heart,
  MessageCircle,
  Edit
} from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import Link from 'next/link';

interface ProfileUser {
  id: string;
  name: string;
  email: string;
  bio: string;
  location: string;
  website: string;
  joinedAt: Date;
  followers: number;
  following: number;
  postsCount: number;
  avatar: string | null;
}

interface UserPost {
  id: number;
  title: string;
  description: string;
  slug: string;
  createdAt: Date;
  likes: number;
  comments: number;
}

interface ProfileContentProps {
  user: ProfileUser;
  posts: UserPost[];
  isOwnProfile: boolean;
}

const ProfileContent = ({ user, posts, isOwnProfile }: ProfileContentProps) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Profile Header */}
      <Card className="overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20"></div>
        <CardContent className="relative pt-0 pb-8">
          <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-16 md:-mt-12">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center border-4 border-background shadow-lg">
                <User className="w-12 h-12 md:w-16 md:h-16 text-primary-foreground" />
              </div>
            </div>

            {/* Profile Info */}
            <div className="flex-1 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold">{user.name}</h1>
                  <p className="text-muted-foreground">{user.email}</p>
                </div>
                
                {isOwnProfile ? (
                  <Button variant="outline" className="gap-2 self-start">
                    <Edit className="w-4 h-4" />
                    Edit Profile
                  </Button>
                ) : (
                  <div className="flex gap-2 self-start">
                    <Button className="gap-2">
                      <UserPlus className="w-4 h-4" />
                      Follow
                    </Button>
                    <Button variant="outline">Message</Button>
                  </div>
                )}
              </div>

              {/* Bio */}
              <p className="text-lg leading-relaxed max-w-2xl">{user.bio}</p>

              {/* Profile Details */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                {user.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{user.location}</span>
                  </div>
                )}
                {user.website && (
                  <div className="flex items-center gap-1">
                    <Globe className="w-4 h-4" />
                    <a 
                      href={user.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      {user.website.replace('https://', '')}
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {user.joinedAt.toLocaleDateString('en-US', { 
                    month: 'long', 
                    year: 'numeric' 
                  })}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="flex gap-6 pt-2">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span className="font-semibold">{user.followers.toLocaleString()}</span>
                  <span className="text-muted-foreground">followers</span>
                </div>
                <div className="flex items-center gap-1">
                  <UserPlus className="w-4 h-4" />
                  <span className="font-semibold">{user.following.toLocaleString()}</span>
                  <span className="text-muted-foreground">following</span>
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  <span className="font-semibold">{user.postsCount}</span>
                  <span className="text-muted-foreground">posts</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Posts Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {isOwnProfile ? 'Your Posts' : `Posts by ${user.name}`}
          </h2>
          <span className="text-muted-foreground">{posts.length} articles</span>
        </div>

        {posts.length === 0 ? (
          <Card className="text-center py-12">
            <CardContent>
              <FileText className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No posts yet</h3>
              <p className="text-muted-foreground mb-4">
                {isOwnProfile 
                  ? "You haven't published any posts yet. Start writing to share your thoughts!"
                  : `${user.name} hasn't published any posts yet.`
                }
              </p>
              {isOwnProfile && (
                <Button asChild>
                  <Link href="/post/create">Create Your First Post</Link>
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-all duration-200">
                <CardHeader>
                  <CardTitle className="line-clamp-2 group-hover:text-primary transition-colors">
                    <Link href={`/post/${post.slug}`}>
                      {post.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground line-clamp-3 leading-relaxed">
                    {post.description}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <time dateTime={post.createdAt.toISOString()}>
                      {post.createdAt.toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </time>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileContent;