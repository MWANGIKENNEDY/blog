import { prisma } from './client';

// Generate random author IDs (simulating different users)
const authorIds = [
  'user_2abc123def456',
  'user_2xyz789ghi012',
  'user_2mno345pqr678',
  'user_2stu901vwx234',
  'user_2def567abc890',
  'user_2ghi123jkl456',
  'user_2pqr789stu012',
  'user_2vwx345yzab678'
];

const dummyPosts = [
  {
    title: "Getting Started with Next.js 16: A Complete Guide",
    description: "Explore the latest features and improvements in Next.js 16, including the new App Router, Server Components, and performance optimizations.",
    content: `# Getting Started with Next.js 16

Next.js 16 brings revolutionary changes to the React ecosystem. In this comprehensive guide, we'll explore the key features that make this version a game-changer for modern web development.

## What's New in Next.js 16

### App Router
The new App Router provides a more intuitive way to structure your applications. With file-based routing and nested layouts, building complex applications has never been easier.

### Server Components
Server Components allow you to render components on the server, reducing the JavaScript bundle size and improving performance significantly.

### Improved Performance
Next.js 16 includes numerous performance optimizations, including better tree-shaking, improved bundling, and faster development builds.

## Getting Started

To create a new Next.js 16 project:

\`\`\`bash
npx create-next-app@latest my-app
cd my-app
npm run dev
\`\`\`

## Conclusion

Next.js 16 represents a significant step forward in React development. The combination of Server Components, improved routing, and performance optimizations makes it an excellent choice for modern web applications.`,
    slug: "getting-started-with-nextjs-16-complete-guide"
  },
  {
    title: "The Future of Web Development: Trends to Watch in 2026",
    description: "Discover the emerging trends and technologies that will shape web development in 2026, from AI integration to new frameworks.",
    content: `# The Future of Web Development: Trends to Watch in 2026

As we move into 2026, the web development landscape continues to evolve at a rapid pace. Here are the key trends that will define the future of our industry.

## AI-Powered Development

Artificial Intelligence is revolutionizing how we write code. From intelligent code completion to automated testing, AI tools are becoming indispensable for developers.

### Key AI Tools
- GitHub Copilot for code generation
- AI-powered debugging assistants
- Automated code review systems

## Edge Computing

Edge computing is bringing computation closer to users, resulting in faster load times and better user experiences.

## WebAssembly Growth

WebAssembly (WASM) is enabling high-performance applications in the browser, opening new possibilities for web applications.

## Conclusion

The future of web development is bright, with exciting technologies on the horizon that will make our applications faster, more intelligent, and more user-friendly.`,
    slug: "future-of-web-development-trends-2026"
  },
  {
    title: "Building Scalable APIs with Node.js and TypeScript",
    description: "Learn how to create robust, type-safe APIs using Node.js and TypeScript, with best practices for scalability and maintainability.",
    content: `# Building Scalable APIs with Node.js and TypeScript

Creating scalable APIs is crucial for modern applications. In this guide, we'll explore how to build robust, type-safe APIs using Node.js and TypeScript.

## Why TypeScript for APIs?

TypeScript provides several advantages for API development:
- Type safety across your entire application
- Better IDE support and autocomplete
- Easier refactoring and maintenance
- Compile-time error detection

## Project Setup

Start by setting up your project structure:

\`\`\`bash
mkdir my-api
cd my-api
npm init -y
npm install express typescript @types/express
npm install -D nodemon ts-node
\`\`\`

## Best Practices

### 1. Use Proper Error Handling
Always implement comprehensive error handling to ensure your API is robust and user-friendly.

### 2. Implement Rate Limiting
Protect your API from abuse by implementing rate limiting using libraries like express-rate-limit.

### 3. Add Input Validation
Use libraries like Joi or Zod to validate incoming requests and ensure data integrity.

## Conclusion

Building scalable APIs with Node.js and TypeScript requires careful planning and adherence to best practices. The investment in proper architecture pays off in the long run.`,
    slug: "building-scalable-apis-nodejs-typescript"
  },
  {
    title: "CSS Grid vs Flexbox: When to Use Which",
    description: "A comprehensive comparison of CSS Grid and Flexbox, helping you choose the right layout method for your projects.",
    content: `# CSS Grid vs Flexbox: When to Use Which

Both CSS Grid and Flexbox are powerful layout systems, but they serve different purposes. Understanding when to use each one is crucial for effective web design.

## CSS Grid: The Two-Dimensional Layout System

CSS Grid excels at creating complex, two-dimensional layouts. It's perfect for:
- Page layouts
- Card grids
- Complex responsive designs

### Example: Basic Grid Layout

\`\`\`css
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}
\`\`\`

## Flexbox: The One-Dimensional Layout System

Flexbox is ideal for one-dimensional layouts and component-level design:
- Navigation bars
- Centering content
- Distributing space between items

### Example: Flex Navigation

\`\`\`css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
\`\`\`

## When to Use Which

- **Use Grid** for overall page layout and two-dimensional arrangements
- **Use Flexbox** for component layouts and one-dimensional arrangements
- **Combine both** for maximum flexibility

## Conclusion

Both CSS Grid and Flexbox have their place in modern web development. Understanding their strengths helps you create better, more maintainable layouts.`,
    slug: "css-grid-vs-flexbox-when-to-use-which"
  },
  {
    title: "React Server Components: A Deep Dive",
    description: "Explore React Server Components in detail, understanding their benefits, use cases, and how they're changing React development.",
    content: `# React Server Components: A Deep Dive

React Server Components represent a paradigm shift in how we think about React applications. Let's explore what they are and how they're changing the game.

## What Are Server Components?

Server Components are React components that render on the server, allowing you to:
- Reduce bundle size
- Improve initial page load
- Access server-side resources directly

## Benefits

### 1. Reduced Bundle Size
Server Components don't ship JavaScript to the client, significantly reducing your bundle size.

### 2. Better Performance
By rendering on the server, you can provide faster initial page loads and better Core Web Vitals scores.

### 3. Direct Database Access
Server Components can directly access databases and APIs without exposing sensitive information to the client.

## Example: Server Component

\`\`\`jsx
// This runs on the server
async function BlogPost({ id }) {
  const post = await db.post.findUnique({ where: { id } });
  
  return (
    <article>
      <h1>{post.title}</h1>
      <p>{post.content}</p>
    </article>
  );
}
\`\`\`

## Best Practices

1. Use Server Components for data fetching
2. Keep Client Components for interactivity
3. Minimize the client-server boundary crossings

## Conclusion

React Server Components are revolutionizing how we build React applications, offering better performance and developer experience.`,
    slug: "react-server-components-deep-dive"
  },
  {
    title: "Database Design Patterns for Modern Applications",
    description: "Learn essential database design patterns that will help you build efficient, scalable applications with proper data modeling.",
    content: `# Database Design Patterns for Modern Applications

Good database design is the foundation of any successful application. Let's explore essential patterns that will help you build scalable, maintainable systems.

## The Repository Pattern

The Repository pattern provides a uniform interface for accessing data, regardless of the underlying storage mechanism.

### Benefits
- Separation of concerns
- Easier testing
- Flexibility in data sources

### Implementation Example

\`\`\`typescript
interface UserRepository {
  findById(id: string): Promise<User | null>;
  create(user: CreateUserData): Promise<User>;
  update(id: string, data: UpdateUserData): Promise<User>;
  delete(id: string): Promise<void>;
}
\`\`\`

## The Unit of Work Pattern

This pattern maintains a list of objects affected by a business transaction and coordinates writing out changes.

## Active Record vs Data Mapper

### Active Record
- Objects carry both data and behavior
- Simple for basic CRUD operations
- Good for rapid prototyping

### Data Mapper
- Separates data access logic from business logic
- Better for complex domains
- More testable

## Normalization vs Denormalization

### When to Normalize
- Reduce data redundancy
- Ensure data consistency
- Save storage space

### When to Denormalize
- Improve read performance
- Reduce complex joins
- Handle high-traffic scenarios

## Conclusion

Choosing the right database design patterns depends on your specific use case, but understanding these fundamentals will help you make informed decisions.`,
    slug: "database-design-patterns-modern-applications"
  },
  {
    title: "Mastering Git: Advanced Workflows for Teams",
    description: "Take your Git skills to the next level with advanced workflows, branching strategies, and collaboration techniques for development teams.",
    content: `# Mastering Git: Advanced Workflows for Teams

Git is more than just version control—it's a powerful collaboration tool. Let's explore advanced workflows that will improve your team's productivity.

## Git Flow vs GitHub Flow

### Git Flow
- Feature branches
- Develop and master branches
- Release branches
- Hotfix branches

### GitHub Flow
- Simpler workflow
- Feature branches merge directly to main
- Continuous deployment friendly

## Advanced Git Commands

### Interactive Rebase
\`\`\`bash
git rebase -i HEAD~3
\`\`\`

Use interactive rebase to:
- Squash commits
- Reorder commits
- Edit commit messages
- Split commits

### Cherry Picking
\`\`\`bash
git cherry-pick <commit-hash>
\`\`\`

Apply specific commits from one branch to another.

### Bisect for Bug Hunting
\`\`\`bash
git bisect start
git bisect bad HEAD
git bisect good <known-good-commit>
\`\`\`

## Best Practices

1. **Write meaningful commit messages**
2. **Use conventional commits**
3. **Keep commits atomic**
4. **Review code before merging**
5. **Use protected branches**

## Handling Merge Conflicts

Merge conflicts are inevitable in team environments. Here's how to handle them effectively:

1. Understand the conflict
2. Communicate with your team
3. Test thoroughly after resolution
4. Consider using merge tools

## Conclusion

Mastering Git workflows is essential for effective team collaboration. Choose the workflow that fits your team's needs and stick to it consistently.`,
    slug: "mastering-git-advanced-workflows-teams"
  },
  {
    title: "Performance Optimization in React Applications",
    description: "Comprehensive guide to optimizing React applications for better performance, covering techniques from basic to advanced.",
    content: `# Performance Optimization in React Applications

React applications can become slow without proper optimization. Let's explore techniques to keep your apps fast and responsive.

## Understanding React Performance

React's virtual DOM is fast, but it's not magic. Understanding how React works helps you optimize effectively.

### The Reconciliation Process
1. State changes trigger re-renders
2. Virtual DOM comparison
3. DOM updates for changed elements

## Optimization Techniques

### 1. Use React.memo
Prevent unnecessary re-renders of functional components:

\`\`\`jsx
const ExpensiveComponent = React.memo(({ data }) => {
  return <div>{/* expensive rendering */}</div>;
});
\`\`\`

### 2. useMemo and useCallback
Memoize expensive calculations and functions:

\`\`\`jsx
const expensiveValue = useMemo(() => {
  return heavyCalculation(data);
}, [data]);

const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
\`\`\`

### 3. Code Splitting
Split your code to reduce initial bundle size:

\`\`\`jsx
const LazyComponent = lazy(() => import('./LazyComponent'));
\`\`\`

### 4. Virtualization
For large lists, use virtualization libraries like react-window.

## Measuring Performance

### React DevTools Profiler
Use the Profiler to identify performance bottlenecks in your components.

### Web Vitals
Monitor Core Web Vitals:
- Largest Contentful Paint (LCP)
- First Input Delay (FID)
- Cumulative Layout Shift (CLS)

## Common Performance Pitfalls

1. **Inline object creation in render**
2. **Not using keys properly in lists**
3. **Excessive re-renders**
4. **Large bundle sizes**

## Conclusion

Performance optimization is an ongoing process. Profile your application regularly and apply optimizations where they matter most.`,
    slug: "performance-optimization-react-applications"
  },
  {
    title: "Building Accessible Web Applications: A Developer's Guide",
    description: "Learn how to create inclusive web applications that work for everyone, covering WCAG guidelines and practical implementation tips.",
    content: `# Building Accessible Web Applications: A Developer's Guide

Web accessibility isn't optional—it's essential. Let's explore how to build applications that work for everyone.

## Understanding Web Accessibility

Web accessibility means ensuring that people with disabilities can use your web applications effectively.

### The Four Principles of WCAG
1. **Perceivable** - Information must be presentable in ways users can perceive
2. **Operable** - Interface components must be operable
3. **Understandable** - Information and UI operation must be understandable
4. **Robust** - Content must be robust enough for various assistive technologies

## Essential Accessibility Techniques

### Semantic HTML
Use proper HTML elements for their intended purpose:

\`\`\`html
<button>Click me</button> <!-- Not <div onclick="..."> -->
<nav>...</nav>
<main>...</main>
<aside>...</aside>
\`\`\`

### ARIA Labels and Roles
Enhance semantics when HTML isn't enough:

\`\`\`html
<button aria-label="Close dialog">×</button>
<div role="alert">Error message</div>
\`\`\`

### Keyboard Navigation
Ensure all interactive elements are keyboard accessible:

\`\`\`css
:focus-visible {
  outline: 2px solid #0066cc;
  outline-offset: 2px;
}
\`\`\`

### Color and Contrast
- Maintain sufficient color contrast (4.5:1 for normal text)
- Don't rely solely on color to convey information

## Testing for Accessibility

### Automated Testing
- Use tools like axe-core
- Integrate accessibility tests in your CI/CD pipeline

### Manual Testing
- Navigate using only the keyboard
- Test with screen readers
- Check color contrast

### User Testing
Include users with disabilities in your testing process.

## Common Accessibility Issues

1. **Missing alt text for images**
2. **Poor color contrast**
3. **Inaccessible forms**
4. **Keyboard traps**
5. **Missing focus indicators**

## Accessibility in React

\`\`\`jsx
// Good: Accessible form
<form>
  <label htmlFor="email">Email Address</label>
  <input 
    id="email" 
    type="email" 
    required 
    aria-describedby="email-error"
  />
  <div id="email-error" role="alert">
    {emailError}
  </div>
</form>
\`\`\`

## Conclusion

Building accessible applications benefits everyone. Start with semantic HTML, add ARIA when needed, and test regularly with real users.`,
    slug: "building-accessible-web-applications-guide"
  },
  {
    title: "The Art of Code Reviews: Best Practices for Teams",
    description: "Master the art of effective code reviews with proven strategies that improve code quality and foster team collaboration.",
    content: `# The Art of Code Reviews: Best Practices for Teams

Code reviews are one of the most effective ways to improve code quality and share knowledge within a team. Let's explore how to do them right.

## Why Code Reviews Matter

### Benefits
- **Catch bugs early** - Multiple eyes spot issues
- **Knowledge sharing** - Team learns from each other
- **Code consistency** - Maintain coding standards
- **Mentorship** - Senior developers guide juniors

## The Review Process

### Before Submitting
1. **Self-review first** - Catch obvious issues
2. **Write clear descriptions** - Explain what and why
3. **Keep changes focused** - One feature per PR
4. **Add tests** - Ensure functionality works

### During Review
1. **Be constructive** - Focus on the code, not the person
2. **Ask questions** - "Why did you choose this approach?"
3. **Suggest alternatives** - Provide better solutions
4. **Praise good code** - Acknowledge excellent work

### Example: Good Review Comment
\`\`\`
Consider using a Map instead of an object here for better performance 
with frequent lookups. Also, this would handle edge cases with 
prototype pollution.

// Suggested change:
const cache = new Map();
\`\`\`

## What to Look For

### Code Quality
- **Readability** - Is the code easy to understand?
- **Performance** - Are there obvious performance issues?
- **Security** - Any security vulnerabilities?
- **Testing** - Are there adequate tests?

### Architecture
- **Design patterns** - Are appropriate patterns used?
- **Separation of concerns** - Is code properly organized?
- **Dependencies** - Are dependencies necessary and up-to-date?

## Common Review Mistakes

### For Reviewers
1. **Nitpicking style issues** - Use automated tools instead
2. **Being too harsh** - Remember there's a person behind the code
3. **Not explaining suggestions** - Always provide context

### For Authors
1. **Taking feedback personally** - It's about the code, not you
2. **Arguing every point** - Be open to suggestions
3. **Making changes without discussion** - Communicate first

## Tools and Automation

### Automated Checks
- **Linting** - ESLint, Prettier
- **Testing** - Unit, integration, e2e tests
- **Security** - Snyk, CodeQL
- **Performance** - Lighthouse CI

### Review Tools
- GitHub Pull Requests
- GitLab Merge Requests
- Bitbucket Pull Requests
- Azure DevOps

## Building a Review Culture

1. **Set clear expectations** - Define what good looks like
2. **Make it safe** - Encourage questions and learning
3. **Lead by example** - Senior developers model good behavior
4. **Celebrate improvements** - Acknowledge growth

## Conclusion

Effective code reviews are a skill that improves with practice. Focus on being constructive, educational, and collaborative to build a strong team culture.`,
    slug: "art-of-code-reviews-best-practices-teams"
  }
];

async function main() {
  console.log('🌱 Starting database seed...');

  for (const post of dummyPosts) {
    // Randomly select an author ID
    const randomAuthorId = authorIds[Math.floor(Math.random() * authorIds.length)];
    
    try {
      const createdPost = await prisma.post.create({
        data: {
          ...post,
          authorId: randomAuthorId,
        },
      });
      
      console.log(`✅ Created post: "${createdPost.title}" by ${randomAuthorId}`);
    } catch (error) {
      console.error(`❌ Error creating post "${post.title}":`, error);
    }
  }

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });