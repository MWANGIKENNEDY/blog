# Modern Blog SaaS Platform

A production-ready blog platform built with Next.js 16, featuring modern UI, theme switching, and comprehensive content management capabilities.

## 🚀 Current Features

### ✅ Core Functionality
- **CRUD Operations** - Create, read, update, delete blog posts
- **User Authentication** - Powered by Clerk with social login
- **Modern UI/UX** - Glassmorphism design with smooth animations
- **Theme System** - Light/Dark/System theme switching with persistence
- **Responsive Design** - Mobile-first approach with hamburger navigation
- **Database** - PostgreSQL with Prisma ORM
- **Type Safety** - Full TypeScript implementation

### ✅ Technical Stack
- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Radix UI, Lucide Icons
- **Database**: PostgreSQL, Prisma
- **Authentication**: Clerk
- **State Management**: TanStack Query
- **Form Handling**: React Hook Form + Zod validation

## 🎯 Production-Ready SaaS Features Roadmap

### 📋 Phase 1: MVP+ (Immediate Priority)
- [ ] **Rich Text Editor** - TipTap integration with image support
- [ ] **Basic Analytics** - Post views, engagement metrics
- [ ] **Comments System** - Nested comments with moderation
- [ ] **Media Management** - File upload with S3/Cloudinary
- [ ] **Search & Discovery** - Full-text search with Algolia
- [ ] **SEO Optimization** - Meta tags, OpenGraph, sitemap

### 📋 Phase 2: Growth Features
- [ ] **Multi-Tenancy** - Organization/team management
- [ ] **Subscription Billing** - Stripe integration with usage limits
- [ ] **Advanced Permissions** - Role-based access control
- [ ] **Email Notifications** - Post updates, comments, newsletters
- [ ] **API Endpoints** - RESTful API for external integrations
- [ ] **Content Scheduling** - Publish posts at specific times

### 📋 Phase 3: Enterprise Scale
- [ ] **Advanced Analytics** - Dashboard with insights and reports
- [ ] **Content Moderation** - AI-powered content filtering
- [ ] **Performance Optimization** - Redis caching, CDN integration
- [ ] **Enterprise Features** - SSO, custom domains, white-labeling
- [ ] **Third-party Integrations** - Webhooks, Zapier, social platforms

## 🗄️ Database Schema & Type System

### Current Schema
```prisma
model User {
  id        String   @id @default(cuid())
  clerkId   String   @unique
  username  String
  imageUrl  String?
  createdAt DateTime @default(now())

  posts     Post[]
  likes     Like[]
  bookmarks Bookmark[]
  comments  Comment[]
  following Follow[] @relation("Following")
  followers Follow[] @relation("Followers")
}

model Post {
  id          String   @id @default(cuid())
  title       String
  description String
  content     String?
  slug        String   @unique
  authorId    String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  author    User       @relation(fields: [authorId], references: [id])
  likes     Like[]
  bookmarks Bookmark[]
  comments  Comment[]
}
```

### Type System Architecture

#### **Shared Type Definitions** (`types/post.ts`)
```typescript
export type Post = {
  id: string;           // CUID string, not number
  title: string;
  description: string;
  slug: string;         // SEO-friendly URL identifier
  authorId: string;     // References User.id
  createdAt: Date;
  updatedAt: Date;
  content: string | null; // Nullable content field
  author: {
    name: string;       // Computed from Clerk user data
  };
};

export type PostWithCounts = Post & {
  _count: {
    likes: number;
    comments: number;
    bookmarks: number;
  };
};
```

#### **Key Design Decisions**

1. **CUID vs Auto-increment IDs**
   - **Used**: `String @id @default(cuid())` 
   - **Why**: Better for distributed systems, URL-safe, non-sequential
   - **Impact**: All ID references must be `string` type

2. **Slug-based Routing**
   - **Pattern**: `/post/[slug]` instead of `/post/[id]`
   - **Benefits**: SEO-friendly URLs, better UX
   - **Implementation**: Auto-generated from title using `slugify()`

3. **Nullable Content**
   - **Schema**: `content String?` (optional)
   - **TypeScript**: `content: string | null`
   - **Handling**: Graceful fallback in UI components

4. **Clerk Integration**
   - **User ID**: Stored as `clerkId` (Clerk's user ID)
   - **Author Relations**: Uses internal `User.id` for relationships
   - **Sync Strategy**: `upsertUser()` keeps Clerk and DB in sync

#### **Common Type Issues & Solutions**

**❌ Problem**: Type mismatch between schema and components
```typescript
// Schema has string IDs, component expects number
const PostDeleteButton = ({ postId }: { postId: number }) => // ❌
```

**✅ Solution**: Use consistent string types
```typescript
// Updated to match schema
const PostDeleteButton = ({ postId }: { postId: string }) => // ✅
```

**❌ Problem**: Nullable content not handled
```typescript
// Component expects non-null content
content: string; // ❌
```

**✅ Solution**: Handle nullable content
```typescript
// Allow null and handle in UI
content: string | null; // ✅
{postcontent.content || "No content available."}
```

### Enhanced Schema for Full SaaS Features

### Key Schema Features

#### **User Management**
- **Enhanced User Profile**: Bio, location, website, avatar
- **Username System**: Unique usernames for profile URLs
- **Clerk Integration**: Links to Clerk authentication system

#### **Content Features**
- **Comments System**: Nested comments with replies
- **Like System**: Like posts and comments separately
- **Bookmark System**: Save posts for later reading
- **Tag System**: Categorize posts with colored tags
- **Analytics**: Track post views and engagement

#### **Social Features**
- **Follow System**: Users can follow each other
- **Notification System**: Real-time notifications for interactions
- **Profile Pages**: Public profiles with user stats

#### **SaaS Features**
- **Organizations**: Team/company accounts
- **Member Roles**: Different permission levels
- **Subscription Plans**: FREE, PRO, ENTERPRISE tiers

#### **Data Relationships**
- **Cascading Deletes**: Proper cleanup when users/posts are deleted
- **Unique Constraints**: Prevent duplicate likes, follows, bookmarks
- **Optimized Queries**: Efficient database structure for performance

### Migration Strategy & Type Safety

#### **Database Migration Steps**
1. **Phase 1**: Update existing schema to use CUIDs
   ```bash
   # Update schema.prisma with String IDs
   npx prisma db push
   npx prisma generate
   ```

2. **Phase 2**: Update TypeScript types
   ```bash
   # Create shared type definitions
   mkdir types
   # Update all component imports
   ```

3. **Phase 3**: Add enhanced features (likes, comments, follows)
   ```bash
   # Add new models to schema
   npx prisma db push
   ```

#### **Type Safety Best Practices**

1. **Shared Type Definitions**
   ```typescript
   // ✅ Single source of truth
   import { Post } from "@/types/post";
   
   // ❌ Duplicate type definitions
   type Post = { id: number; ... } // Don't do this
   ```

2. **Server Action Type Safety**
   ```typescript
   // ✅ Proper typing with error handling
   export const createPost = async (
     title: string,
     description: string,
     content: string,
     slug: string
   ): Promise<{ success: boolean; message: string; post?: Post }> => {
     // Implementation with proper error handling
   };
   ```

3. **Component Prop Validation**
   ```typescript
   // ✅ Use shared types for consistency
   interface PostContentProps {
     postcontent: Post;
     isAuthor: boolean;
   }
   ```

#### **User Synchronization System**

**Problem**: Clerk users need to exist in your database for relationships

**Solution**: Server-side user synchronization
```typescript
// lib/user.ts - Sync Clerk users to database
export async function upsertUser() {
  const { userId } = await auth();
  if (!userId) return null;

  const clerkUser = await currentUser();
  if (!clerkUser) return null;

  // Sync to database with unique username generation
  const user = await prisma.user.upsert({
    where: { clerkId: clerkUser.id },
    create: { /* user data */ },
    update: { /* updated data */ },
  });

  return user;
}
```

**Integration Points**:
- ~~**Middleware**: Sync on every authenticated request~~ ❌ **Removed** - causes auth errors
- **Server Actions**: Ensure user exists before operations ✅ **Recommended**
- ~~**Client Components**: Sync when user loads~~ ❌ **Removed** - causes PostgreSQL client errors

**Current Implementation**:
```typescript
// In server actions
export const createPost = async (...) => {
  const user = await currentUser();
  if (!user) return { success: false, message: "Authentication required" };

  // Sync user to database
  const dbUser = await upsertUser();
  if (!dbUser) return { success: false, message: "User sync failed" };

  // Use dbUser.id for database operations
  await prisma.post.create({
    data: { authorId: dbUser.id, ... }
  });
};
```

#### **Error Handling Patterns**

1. **Database Operations**
   ```typescript
   try {
     const post = await prisma.post.create({ data });
     return { success: true, post };
   } catch (error) {
     console.error("Database error:", error);
     return { success: false, message: "Operation failed" };
   }
   ```

2. **Type Validation**
   ```typescript
   // Validate nullable fields
   const content = post.content || "No content available";
   
   // Check required relationships
   if (!post.author) {
     throw new Error("Post author not found");
   }
   ```

3. **User Authorization**
   ```typescript
   // Verify user ownership
   if (post.authorId !== currentUser.id) {
     return { success: false, message: "Unauthorized" };
   }
   ```

## 🔧 Server Actions & API Architecture

### Server Actions Structure (`lib/actions.ts`)

Our server actions follow a consistent pattern for type safety and error handling:

```typescript
"use server";

import { prisma } from "@/prisma/client";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { upsertUser } from "@/lib/user";

// Standard response type for mutations
type ActionResponse<T = any> = {
  success: boolean;
  message: string;
  data?: T;
};
```

### Action Categories

#### **User Management**
```typescript
// Sync Clerk user to database
export const getUserByClerkId = async (clerkId: string) => {
  // Get user with error handling
};

// Get profile with stats
export const getAuthorProfile = async (userId: string) => {
  // Include follower/following counts
};
```

#### **Post Operations**
```typescript
// CRUD operations with proper validation
export const createPost = async (title: string, description: string, content: string, slug: string) => {
  // 1. Authenticate user
  // 2. Sync user to database
  // 3. Validate slug uniqueness
  // 4. Create post
  // 5. Revalidate cache
};

export const getPostBySlug = async (slug: string) => {
  // Get post with author info and counts
};
```

#### **Social Features**
```typescript
// Like system
export const likePost = async (postId: string) => {
  // Toggle like with duplicate prevention
};

// Bookmark system  
export const bookmarkPost = async (postId: string) => {
  // Save post for later reading
};

// Comment system
export const addComment = async (postId: string, content: string) => {
  // Add comment with user validation
};

// Follow system
export const followUser = async (followingId: string) => {
  // Follow user with self-follow prevention
};
```

### Authentication & Authorization Pattern

Every mutation action follows this pattern:

```typescript
export const someAction = async (params: any) => {
  try {
    // 1. Check authentication
    const user = await currentUser();
    if (!user) {
      return { success: false, message: "Authentication required" };
    }

    // 2. Sync user to database
    await upsertUser();
    const dbUser = await getUserByClerkId(user.id);
    if (!dbUser) {
      return { success: false, message: "User sync failed" };
    }

    // 3. Validate permissions
    if (resource.authorId !== dbUser.id) {
      return { success: false, message: "Unauthorized" };
    }

    // 4. Perform operation
    const result = await prisma.model.operation({ data });

    // 5. Revalidate cache
    revalidatePath("/relevant-path");

    return { success: true, message: "Operation successful", data: result };
  } catch (error) {
    console.error("Action error:", error);
    return { success: false, message: "Operation failed" };
  }
};
```

### Cache Management

We use Next.js `revalidatePath` for efficient cache invalidation:

```typescript
// Revalidate specific paths after mutations
revalidatePath("/");                    // Home page (post list)
revalidatePath(`/post/${slug}`);        // Specific post page
revalidatePath(`/profile/${userId}`);   // User profile
```

### Client-Side Usage

```typescript
// In React components
import { likePost, createPost } from "@/lib/actions";

const handleLike = async () => {
  const result = await likePost(postId);
  if (result.success) {
    toast.success(result.message);
  } else {
    toast.error(result.message);
  }
};
```

## 🏗️ Planned Architecture Enhancements
```prisma
// Enhanced User Profile
model User {
  id          String   @id @default(cuid())
  clerkId     String   @unique // Clerk user ID
  email       String   @unique
  name        String
  username    String?  @unique
  bio         String?
  location    String?
  website     String?
  avatar      String?
  joinedAt    DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  // Relations
  posts       Post[]
  comments    Comment[]
  likes       Like[]
  bookmarks   Bookmark[]
  followers   Follow[] @relation("UserFollowers")
  following   Follow[] @relation("UserFollowing")
  
  @@map("users")
}

// Enhanced Post model
model Post {
  id          Int      @id @default(autoincrement())
  title       String
  description String
  content     String
  slug        String   @unique
  published   Boolean  @default(true)
  featured    Boolean  @default(false)
  authorId    String
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
  
  // Relations
  author      User       @relation(fields: [authorId], references: [clerkId], onDelete: Cascade)
  comments    Comment[]
  likes       Like[]
  bookmarks   Bookmark[]
  tags        PostTag[]
  
  @@map("posts")
}

// Comments System
model Comment {
  id        String   @id @default(cuid())
  content   String
  postId    Int
  authorId  String
  parentId  String?  // For nested comments/replies
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  // Relations
  post      Post      @relation(fields: [postId], references: [id], onDelete: Cascade)
  author    User      @relation(fields: [authorId], references: [clerkId], onDelete: Cascade)
  parent    Comment?  @relation("CommentReplies", fields: [parentId], references: [id])
  replies   Comment[] @relation("CommentReplies")
  likes     Like[]
  
  @@map("comments")
}

// Like System (for posts and comments)
model Like {
  id        String   @id @default(cuid())
  userId    String
  postId    Int?
  commentId String?
  createdAt DateTime @default(now())
  
  // Relations
  user      User     @relation(fields: [userId], references: [clerkId], onDelete: Cascade)
  post      Post?    @relation(fields: [postId], references: [id], onDelete: Cascade)
  comment   Comment? @relation(fields: [commentId], references: [id], onDelete: Cascade)
  
  // Constraints
  @@unique([userId, postId])
  @@unique([userId, commentId])
  @@map("likes")
}

// Bookmark System
model Bookmark {
  id        String   @id @default(cuid())
  userId    String
  postId    Int
  createdAt DateTime @default(now())
  
  // Relations
  user      User @relation(fields: [userId], references: [clerkId], onDelete: Cascade)
  post      Post @relation(fields: [postId], references: [id], onDelete: Cascade)
  
  // Constraints
  @@unique([userId, postId])
  @@map("bookmarks")
}

// Follow System
model Follow {
  id          String   @id @default(cuid())
  followerId  String
  followingId String
  createdAt   DateTime @default(now())
  
  // Relations
  follower    User @relation("UserFollowing", fields: [followerId], references: [clerkId], onDelete: Cascade)
  following   User @relation("UserFollowers", fields: [followingId], references: [clerkId], onDelete: Cascade)
  
  // Constraints
  @@unique([followerId, followingId])
  @@map("follows")
}

// Tag System
model Tag {
  id        String    @id @default(cuid())
  name      String    @unique
  slug      String    @unique
  color     String?   // Hex color for tag display
  createdAt DateTime  @default(now())
  
  // Relations
  posts     PostTag[]
  
  @@map("tags")
}

model PostTag {
  postId Int
  tagId  String
  
  // Relations
  post   Post @relation(fields: [postId], references: [id], onDelete: Cascade)
  tag    Tag  @relation(fields: [tagId], references: [id], onDelete: Cascade)
  
  @@id([postId, tagId])
  @@map("post_tags")
}

// Analytics System
model PostAnalytics {
  id       String   @id @default(cuid())
  postId   Int
  views    Int      @default(0)
  date     DateTime @default(now())
  
  // Relations
  post     Post     @relation(fields: [postId], references: [id], onDelete: Cascade)
  
  @@unique([postId, date])
  @@map("post_analytics")
}

// Organization/Team System (for SaaS features)
model Organization {
  id        String   @id @default(cuid())
  name      String
  slug      String   @unique
  plan      Plan     @default(FREE)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  // Relations
  members   Member[]
  
  @@map("organizations")
}

model Member {
  id     String @id @default(cuid())
  userId String
  orgId  String
  role   Role   @default(MEMBER)
  
  // Relations
  user   User         @relation(fields: [userId], references: [clerkId], onDelete: Cascade)
  org    Organization @relation(fields: [orgId], references: [id], onDelete: Cascade)
  
  @@unique([userId, orgId])
  @@map("members")
}

// Notification System
model Notification {
  id        String           @id @default(cuid())
  userId    String
  type      NotificationType
  title     String
  message   String
  read      Boolean          @default(false)
  data      Json?            // Additional data (post ID, comment ID, etc.)
  createdAt DateTime         @default(now())
  
  // Relations
  user      User @relation(fields: [userId], references: [clerkId], onDelete: Cascade)
  
  @@map("notifications")
}

// Enums
enum Plan { 
  FREE 
  PRO 
  ENTERPRISE 
}

enum Role { 
  OWNER 
  ADMIN 
  EDITOR 
  MEMBER 
}

enum NotificationType {
  LIKE
  COMMENT
  FOLLOW
  MENTION
  POST_PUBLISHED
}
```

### Technology Additions
```json
{
  "stripe": "^14.0.0",
  "@tiptap/react": "^2.1.0",
  "@algolia/client-search": "^4.20.0",
  "@aws-sdk/client-s3": "^3.0.0",
  "@sentry/nextjs": "^7.0.0",
  "redis": "^4.6.0",
  "nodemailer": "^6.9.0"
}
```

### Infrastructure Stack
- **Database**: PostgreSQL (Supabase/Neon)
- **File Storage**: AWS S3 + CloudFront CDN
- **Cache**: Redis (Upstash)
- **Email**: Resend/SendGrid
- **Payments**: Stripe
- **Search**: Algolia
- **Monitoring**: Sentry + Vercel Analytics
- **Deployment**: Vercel

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- Clerk account for authentication

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd blog-saas
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Setup**
```bash
cp .env.example .env
```

Configure your `.env` file:
```env
# Database
DATABASE_URL="postgresql://..."

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Optional: For future features
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
```

4. **Database Setup**
```bash
npx prisma generate
npx prisma db push
```

5. **Run Development Server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📁 Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles with theme variables
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx          # Homepage
│   └── post/             # Post-related pages
├── components/           # Reusable UI components
│   ├── ui/              # Base UI components (shadcn/ui)
│   ├── layout/          # Layout components (Header, etc.)
│   ├── post/            # Post-specific components
│   └── providers/       # Context providers (Theme, etc.)
├── actions/             # Server actions
├── query/               # Database queries
├── lib/                 # Utility functions
├── prisma/              # Database schema and client
└── public/              # Static assets
```

## 🎨 Design System

### Theme System
- **Light Mode**: Clean, minimal design with subtle shadows
- **Dark Mode**: Rich dark theme with proper contrast
- **System Mode**: Automatically follows OS preference
- **Smooth Transitions**: 300ms ease transitions between themes

### UI Components
- **Glassmorphism**: Backdrop blur effects on navigation
- **Micro-interactions**: Hover states, scale effects, animated underlines
- **Responsive**: Mobile-first design with breakpoint-specific layouts
- **Accessibility**: ARIA labels, focus states, keyboard navigation

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Manual Deployment
```bash
npm run build
npm start
```

## ⚡ Optimistic UI with useOptimistic Hook

### Overview
The `useOptimistic` hook is a React 19 feature that enables instant UI updates while server actions are processing, providing a smooth user experience even with slow network connections.

### How It Works
```typescript
const [optimisticState, addOptimistic] = useOptimistic(
  currentState,
  (state, optimisticValue) => {
    // Return new state with optimistic update
    return { ...state, ...optimisticValue };
  }
);
```

### Implementation Patterns for This Project

#### 1. Like Button Optimization
```typescript
// components/post/LikeButton.tsx
'use client';

import { useOptimistic } from 'react';
import { toggleLike } from '@/actions/post';

export function LikeButton({ postId, initialLiked, initialCount }) {
  const [optimisticLike, addOptimisticLike] = useOptimistic(
    { liked: initialLiked, count: initialCount },
    (state, newLiked: boolean) => ({
      liked: newLiked,
      count: state.count + (newLiked ? 1 : -1)
    })
  );

  const handleLike = async () => {
    // Immediately update UI
    addOptimisticLike(!optimisticLike.liked);
    
    // Send server action
    await toggleLike(postId);
  };

  return (
    <button onClick={handleLike}>
      <Heart fill={optimisticLike.liked ? 'red' : 'none'} />
      {optimisticLike.count} likes
    </button>
  );
}
```

#### 2. Bookmark Button Optimization
```typescript
// Similar pattern for bookmarks
const [optimisticBookmark, addOptimisticBookmark] = useOptimistic(
  { bookmarked: initialBookmarked },
  (state, newBookmarked: boolean) => ({
    bookmarked: newBookmarked
  })
);

// Instantly show/hide bookmark state
// Server action runs in background
```

#### 3. Comment System Optimization
```typescript
// components/post/CommentForm.tsx
const [optimisticComments, addOptimisticComment] = useOptimistic(
  comments,
  (state, newComment: Comment) => [...state, newComment]
);

const handleSubmit = async (formData: FormData) => {
  const content = formData.get('content') as string;
  
  // Optimistically add comment to UI
  addOptimisticComment({
    id: 'temp-' + Date.now(),
    content,
    author: currentUser,
    createdAt: new Date(),
    isPending: true // Visual indicator
  });
  
  // Submit to server
  await addComment(postId, content);
};
```

### Benefits for This Project

#### **Instant Feedback**
- Like buttons respond immediately
- Comments appear instantly when posted
- Bookmarks toggle without delay
- Users don't wait for server responses

#### **Better UX on Slow Networks**
- Actions feel responsive even with poor connectivity
- Visual feedback prevents multiple clicks
- Graceful handling of failed requests

#### **Reduced Perceived Loading Time**
- UI updates happen at 60fps
- Server actions run in background
- Users can continue interacting while requests process

### Implementation Strategy

#### **Phase 1: Core Interactions**
1. **Like System**: Instant heart fill/unfill with count updates
2. **Bookmark System**: Immediate bookmark icon state changes
3. **Comment Posting**: Comments appear instantly with pending state

#### **Phase 2: Advanced Features**
1. **Comment Deletion**: Optimistic removal with undo option
2. **Post Creation**: Instant addition to post list
3. **Follow System**: Immediate follow/unfollow button updates

#### **Phase 3: Complex Interactions**
1. **Nested Comments**: Optimistic reply threading
2. **Real-time Updates**: Combine with WebSockets for live updates
3. **Bulk Operations**: Multiple optimistic updates

### Error Handling Patterns

```typescript
const handleOptimisticAction = async (optimisticUpdate) => {
  try {
    // Apply optimistic update
    addOptimistic(optimisticUpdate);
    
    // Execute server action
    const result = await serverAction();
    
    if (!result.success) {
      // Revert optimistic update on failure
      toast.error(result.message);
      // State automatically reverts when server responds
    }
  } catch (error) {
    // Handle network errors
    toast.error('Action failed. Please try again.');
  }
};
```

### Best Practices

#### **1. Visual Indicators**
- Show pending states with opacity/loading spinners
- Use different colors for optimistic vs confirmed states
- Provide clear feedback for failed actions

#### **2. Conflict Resolution**
- Handle cases where optimistic updates conflict with server state
- Implement proper rollback mechanisms
- Show appropriate error messages

#### **3. Performance Considerations**
- Debounce rapid interactions (like multiple likes)
- Batch multiple optimistic updates when possible
- Avoid optimistic updates for critical data

### Integration with Current Architecture

The `useOptimistic` hook works seamlessly with our existing server actions:

```typescript
// Current server action (no changes needed)
export async function toggleLike(postId: string) {
  // ... existing implementation
  return { success: true, liked: newLikeState };
}

// Client component uses optimistic updates
// Server action provides final state
// Next.js revalidation ensures consistency
```

This approach maintains our type-safe server actions while adding instant UI responsiveness, creating a modern, app-like experience for users.

## 🎣 Essential React Hooks for Production

### Core React Hooks

#### **useState & useEffect**
```typescript
// Theme persistence and system preference detection
const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');

useEffect(() => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) setTheme(savedTheme as any);
}, []);

// Auto-save draft posts
const [content, setContent] = useState('');
const [lastSaved, setLastSaved] = useState<Date | null>(null);

useEffect(() => {
  const timer = setTimeout(() => {
    saveDraft(content);
    setLastSaved(new Date());
  }, 2000);

  return () => clearTimeout(timer);
}, [content]);
```

#### **useReducer**
```typescript
// Complex form state management (post editor)
type EditorState = {
  title: string;
  content: string;
  tags: string[];
  isDraft: boolean;
  isPublishing: boolean;
  errors: Record<string, string>;
};

const editorReducer = (state: EditorState, action: EditorAction) => {
  switch (action.type) {
    case 'SET_TITLE':
      return { ...state, title: action.payload, errors: { ...state.errors, title: '' } };
    case 'SET_CONTENT':
      return { ...state, content: action.payload };
    case 'ADD_TAG':
      return { ...state, tags: [...state.tags, action.payload] };
    case 'SET_PUBLISHING':
      return { ...state, isPublishing: action.payload };
    default:
      return state;
  }
};

const [editorState, dispatch] = useReducer(editorReducer, initialState);
```

#### **useContext**
```typescript
// Global user context for authentication state
const UserContext = createContext<{
  user: User | null;
  isLoading: boolean;
  permissions: string[];
}>({
  user: null,
  isLoading: true,
  permissions: []
});

// Organization context for multi-tenancy
const OrgContext = createContext<{
  currentOrg: Organization | null;
  switchOrg: (orgId: string) => void;
  userRole: Role;
}>({
  currentOrg: null,
  switchOrg: () => {},
  userRole: 'MEMBER'
});
```

### Performance Hooks

#### **useMemo**
```typescript
// Expensive computations for analytics
const analyticsData = useMemo(() => {
  return posts.reduce((acc, post) => {
    acc.totalViews += post.views;
    acc.totalLikes += post.likes;
    acc.avgEngagement = acc.totalLikes / acc.totalViews;
    return acc;
  }, { totalViews: 0, totalLikes: 0, avgEngagement: 0 });
}, [posts]);

// Filter and search operations
const filteredPosts = useMemo(() => {
  return posts.filter(post => 
    post.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
    (selectedTags.length === 0 || post.tags.some(tag => selectedTags.includes(tag.id)))
  );
}, [posts, searchQuery, selectedTags]);
```

#### **useCallback**
```typescript
// Event handlers passed to child components
const handleLike = useCallback(async (postId: string) => {
  setOptimisticLikes(prev => ({ ...prev, [postId]: !prev[postId] }));
  await toggleLike(postId);
}, []);

const handleComment = useCallback(async (postId: string, content: string) => {
  const tempComment = { id: `temp-${Date.now()}`, content, isPending: true };
  setOptimisticComments(prev => [...prev, tempComment]);
  await addComment(postId, content);
}, []);

// Debounced search
const debouncedSearch = useCallback(
  debounce((query: string) => {
    setSearchResults(performSearch(query));
  }, 300),
  []
);
```

### React 19 Hooks

#### **useOptimistic** (Already covered above)
```typescript
// Instant UI updates for user interactions
const [optimisticLikes, addOptimisticLike] = useOptimistic(
  likes,
  (state, { postId, liked }) => ({ ...state, [postId]: liked })
);
```

#### **useActionState**
```typescript
// Form submission with loading states
const [state, formAction, isPending] = useActionState(
  async (prevState: any, formData: FormData) => {
    const result = await createPost(formData);
    if (result.success) {
      redirect(`/post/${result.slug}`);
    }
    return result;
  },
  { success: false, message: '', errors: {} }
);

// Usage in form
<form action={formAction}>
  <input name="title" />
  <button disabled={isPending}>
    {isPending ? 'Publishing...' : 'Publish Post'}
  </button>
  {state.message && <p>{state.message}</p>}
</form>
```

#### **use** (for Suspense)
```typescript
// Async data fetching with Suspense
function PostAnalytics({ postId }: { postId: string }) {
  const analytics = use(getPostAnalytics(postId));
  
  return (
    <div>
      <p>Views: {analytics.views}</p>
      <p>Engagement: {analytics.engagement}%</p>
    </div>
  );
}

// Wrapped with Suspense boundary
<Suspense fallback={<AnalyticsLoading />}>
  <PostAnalytics postId={postId} />
</Suspense>
```

### Custom Hooks for Production

#### **useDebounce**
```typescript
// Search input optimization
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Usage
const debouncedSearchQuery = useDebounce(searchQuery, 300);
```

#### **useLocalStorage**
```typescript
// Persist user preferences
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') return initialValue;
    
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  return [storedValue, setValue] as const;
}

// Usage
const [editorPreferences, setEditorPreferences] = useLocalStorage('editor-prefs', {
  fontSize: 14,
  theme: 'dark',
  autoSave: true
});
```

#### **useIntersectionObserver**
```typescript
// Infinite scroll for post lists
function useIntersectionObserver(
  elementRef: RefObject<Element>,
  { threshold = 0, root = null, rootMargin = '0%' }: IntersectionObserverInit = {}
) {
  const [entry, setEntry] = useState<IntersectionObserverEntry>();

  useEffect(() => {
    const node = elementRef?.current;
    const hasIOSupport = !!window.IntersectionObserver;

    if (!hasIOSupport || !node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setEntry(entry),
      { threshold, root, rootMargin }
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [elementRef, threshold, root, rootMargin]);

  return entry;
}

// Usage for infinite scroll
const loadMoreRef = useRef<HTMLDivElement>(null);
const entry = useIntersectionObserver(loadMoreRef, { threshold: 1 });

useEffect(() => {
  if (entry?.isIntersecting && hasNextPage && !isFetchingNextPage) {
    fetchNextPage();
  }
}, [entry, fetchNextPage, hasNextPage, isFetchingNextPage]);
```

#### **useMediaQuery**
```typescript
// Responsive design hooks
function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
      setMatches(media.matches);
    }

    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    
    return () => media.removeEventListener('change', listener);
  }, [matches, query]);

  return matches;
}

// Usage
const isMobile = useMediaQuery('(max-width: 768px)');
const isDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
```

#### **useOnlineStatus**
```typescript
// Network status for offline functionality
function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

// Usage
const isOnline = useOnlineStatus();
if (!isOnline) {
  return <OfflineBanner />;
}
```

#### **useKeyboardShortcuts**
```typescript
// Keyboard shortcuts for power users
function useKeyboardShortcuts(shortcuts: Record<string, () => void>) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = `${event.ctrlKey ? 'ctrl+' : ''}${event.metaKey ? 'cmd+' : ''}${event.key.toLowerCase()}`;
      
      if (shortcuts[key]) {
        event.preventDefault();
        shortcuts[key]();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
}

// Usage in post editor
useKeyboardShortcuts({
  'ctrl+s': () => saveDraft(),
  'cmd+s': () => saveDraft(),
  'ctrl+enter': () => publishPost(),
  'cmd+enter': () => publishPost(),
  'ctrl+b': () => toggleBold(),
  'ctrl+i': () => toggleItalic(),
});
```

### State Management Hooks

#### **useImmer** (for complex state)
```typescript
import { useImmer } from 'use-immer';

// Complex nested state updates
const [editorState, updateEditorState] = useImmer({
  document: {
    title: '',
    content: '',
    metadata: {
      tags: [],
      category: '',
      publishedAt: null
    }
  },
  ui: {
    isPreviewMode: false,
    selectedText: null,
    cursorPosition: 0
  }
});

// Immutable updates made easy
const addTag = (tag: string) => {
  updateEditorState(draft => {
    draft.document.metadata.tags.push(tag);
  });
};
```

#### **useQuery & useMutation** (TanStack Query)
```typescript
// Server state management
const { data: posts, isLoading, error } = useQuery({
  queryKey: ['posts', { page, search, tags }],
  queryFn: () => getPosts({ page, search, tags }),
  staleTime: 5 * 60 * 1000, // 5 minutes
});

const createPostMutation = useMutation({
  mutationFn: createPost,
  onSuccess: (data) => {
    queryClient.invalidateQueries({ queryKey: ['posts'] });
    toast.success('Post published successfully!');
    router.push(`/post/${data.slug}`);
  },
  onError: (error) => {
    toast.error('Failed to publish post');
  }
});
```

### Production Hook Patterns

#### **Error Boundaries with Hooks**
```typescript
function useErrorHandler() {
  return (error: Error, errorInfo: ErrorInfo) => {
    console.error('Error caught by boundary:', error, errorInfo);
    
    // Send to error tracking service
    if (process.env.NODE_ENV === 'production') {
      Sentry.captureException(error, {
        contexts: { errorInfo }
      });
    }
  };
}
```

#### **Performance Monitoring**
```typescript
function usePerformanceMonitor(componentName: string) {
  useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      if (renderTime > 100) { // Log slow renders
        console.warn(`Slow render in ${componentName}: ${renderTime}ms`);
      }
    };
  });
}
```

### Hook Usage Strategy by Feature

#### **Post Editor**
- `useReducer` - Complex form state
- `useDebounce` - Auto-save functionality
- `useKeyboardShortcuts` - Power user features
- `useLocalStorage` - Draft persistence
- `useActionState` - Form submission

#### **Post Feed**
- `useIntersectionObserver` - Infinite scroll
- `useOptimistic` - Like/bookmark interactions
- `useMemo` - Filter/search optimization
- `useQuery` - Data fetching

#### **User Dashboard**
- `useMediaQuery` - Responsive layouts
- `useContext` - Global state access
- `useMutation` - Data modifications
- `useCallback` - Event handler optimization

#### **Analytics Dashboard**
- `useMemo` - Complex calculations
- `use` - Async data with Suspense
- `useQuery` - Real-time data updates

This comprehensive hook strategy ensures optimal performance, user experience, and maintainability in a production SaaS environment.

## 🐛 Troubleshooting

### Common Errors & Solutions

**Error**: `For more details, see https://clerk.com/err/auth-middleware`
```typescript
// ❌ Problem: Using auth() in middleware
const { userId } = await auth(); // Can't use in middleware

// ✅ Solution: Move user sync to server actions
export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect(); // Only use auth.protect() in middleware
  }
  // No user sync in middleware
});
```

**Error**: `Module not found: Can't resolve 'dns'`
```typescript
// ❌ Problem: Client component calling server functions with Prisma
useEffect(() => {
  await upsertUser(); // Prisma client runs on client-side
}, []);

// ✅ Solution: Only call server actions from server components
// Move user sync to server actions only
```

**Error**: `Type 'string' is not assignable to type 'number'`
```typescript
// ❌ Problem: Using old number-based IDs
const postId: number = post.id;

// ✅ Solution: Use string IDs consistently
const postId: string = post.id;
```

**Error**: `Type 'null' is not assignable to type 'string'`
```typescript
// ❌ Problem: Not handling nullable fields
const content: string = post.content;

// ✅ Solution: Handle null values
const content: string = post.content || "No content";
```

### Database Issues

**Error**: `User not found in database`
```bash
# Problem: Clerk user not synced to database
# Solution: Ensure upsertUser() is called

# Check middleware is running
# Verify database connection
# Check Clerk webhook configuration
```

**Error**: `Unique constraint violation`
```bash
# Problem: Duplicate slugs or usernames
# Solution: Implement proper uniqueness checks

# For slugs: Check existing posts before creation
# For usernames: Use generateUniqueUsername()
```

### Authentication Issues

**Error**: `You must be logged in`
```typescript
// Problem: Server action called without authentication
// Solution: Check authentication in components

const user = useUser();
if (!user.isSignedIn) {
  return <SignInButton />;
}
```

### Performance Issues

**Slow page loads**
```typescript
// Problem: N+1 queries or missing includes
// Solution: Use proper Prisma includes

const posts = await prisma.post.findMany({
  include: {
    author: { select: { username: true, imageUrl: true } },
    _count: { select: { likes: true, comments: true } }
  }
});
```

### Development Tips

1. **Use TypeScript Strict Mode**
   ```json
   // tsconfig.json
   {
     "compilerOptions": {
       "strict": true,
       "noUncheckedIndexedAccess": true
     }
   }
   ```

2. **Database Debugging**
   ```bash
   # View generated SQL queries
   npx prisma studio
   
   # Reset database in development
   npx prisma db push --force-reset
   ```

3. **Type Generation**
   ```bash
   # Regenerate Prisma client after schema changes
   npx prisma generate
   
   # Check for type errors
   npm run build
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Radix UI](https://www.radix-ui.com)

---

**Built with ❤️ using modern web technologies**

Core SaaS Features
1. Multi-Tenancy & Organizations
// Add to schema.prisma
model Organization {
  id        String   @id @default(cuid())
  name      String
  slug      String   @unique
  plan      Plan     @default(FREE)
  members   Member[]
  posts     Post[]
  createdAt DateTime @default(now())
}

model Member {
  id     String @id @default(cuid())
  userId String
  orgId  String
  role   Role   @default(MEMBER)
  org    Organization @relation(fields: [orgId], references: [id])
}

enum Plan { FREE, PRO, ENTERPRISE }
enum Role { OWNER, ADMIN, EDITOR, MEMBER }


2. Subscription & Billing System
Stripe integration for payments
Usage-based pricing (posts per month, storage, etc.)
Plan limits enforcement
Billing dashboard with invoices and usage metrics


3. Advanced Content Management
Rich Text Editor:

npm install @tiptap/react @tiptap/starter-kit @tiptap/extension-image
Content Features:

Draft/Published states
Scheduled publishing
Content versioning
SEO optimization (meta tags, OpenGraph)
Content templates
Bulk operations


4. Analytics & Insights

model Analytics {
  id       String   @id @default(cuid())
  postId   Int
  views    Int      @default(0)
  likes    Int      @default(0)
  shares   Int      @default(0)
  date     DateTime @default(now())
  post     Post     @relation(fields: [postId], references: [id])
}


5. User Engagement Features
Comments System:

model Comment {
  id       String    @id @default(cuid())
  content  String
  postId   Int
  authorId String
  parentId String?   // For nested comments
  post     Post      @relation(fields: [postId], references: [id])
  parent   Comment?  @relation("CommentReplies", fields: [parentId], references: [id])
  replies  Comment[] @relation("CommentReplies")
  createdAt DateTime @default(now())
}

Social Features:

Like/Bookmark system
Follow authors
Social sharing
Email notifications


6. Advanced Search & Discovery
npm install @algolia/client-search algoliasearch
Full-text search
Tag system
Category management
Content recommendations
Trending posts


7. Media Management
npm install @aws-sdk/client-s3 @aws-sdk/s3-request-presigner
File upload system (images, videos, documents)
CDN integration (CloudFront/Cloudinary)
Image optimization
Storage quotas per plan


8. API & Integrations
// API routes for external integrations
model ApiKey {
  id        String   @id @default(cuid())
  key       String   @unique
  name      String
  orgId     String
  permissions String[] // READ, WRITE, DELETE
  lastUsed  DateTime?
  createdAt DateTime @default(now())
}



9. Security & Compliance
Rate limiting (Redis + Upstash)
Content moderation
GDPR compliance (data export/deletion)
Audit logs
2FA authentication
Role-based permissions



10. Performance & Monitoring
npm install @sentry/nextjs @vercel/analytics

Error tracking (Sentry)
Performance monitoring
Uptime monitoring
Database query optimization
Caching strategy (Redis)
Implementation Priority
Phase 1 (MVP+):

Rich text editor
Basic analytics
Comments system
Media upload
Search functionality
Phase 2 (Growth):

Multi-tenancy
Subscription billing
Advanced permissions
Email notifications
API endpoints
Phase 3 (Scale):

Advanced analytics
Content moderation
Performance optimization
Enterprise features
Third-party integrations
Tech Stack Recommendations
Add these dependencies:

{
  "stripe": "^14.0.0",
  "@tiptap/react": "^2.1.0",
  "@algolia/client-search": "^4.20.0",
  "@aws-sdk/client-s3": "^3.0.0",
  "@sentry/nextjs": "^7.0.0",
  "redis": "^4.6.0",
  "nodemailer": "^6.9.0",
  "zod": "^3.22.0",
  "@hookform/resolvers": "^3.3.0"
}
Infrastructure:

Database: PostgreSQL (Supabase/Neon)
File Storage: AWS S3 + CloudFront
Cache: Redis (Upstash)
Email: Resend/SendGrid
Payments: Stripe
Monitoring: Sentry + Vercel Analytics
Would you like me to implement any of these features first? I'd recommend starting with the rich text editor and basic analytics since they'll immediately improve user experience.