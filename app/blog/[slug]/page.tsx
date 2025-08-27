"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Moon,
  Sun,
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Share2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

const blogPosts = {
  "the-rise-of-ai-tools": {
    title: "The Rise of AI Tools in Modern Development",
    headline: "AUTOMATION IS REDEFINING CODING",
    byline: "By Ashwajit Tayade",
    date: "June 30, 2025",
    readTime: "6 min read",
    category: "DEVELOPER JOURNAL",
    image: "/ai.png",
    content: `
    <p class="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
      <span class="text-6xl font-serif font-bold float-left mr-3 leading-none text-gray-900 dark:text-gray-100">H</span>
      ey there! This is the first blog I'm posting to my portfolio website, and I wanted to talk about something that has gradually changed the way I code — the rise of AI tools.
    </p>

    <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
      I still remember when I was just starting out with development. I used to watch endless YouTube tutorials and tried to code along. One time, I didn’t understand how responsiveness worked, so I pulled an all-nighter watching tutorials and implementing changes side by side. I was so excited to show it off the next day.
    </p>

    <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
      Fast forward two years, and now my Cursor AI generates most of the React/Next.js code for me. Not because I can't do it myself — it's just way more efficient to prompt it with what I need and get clean, functional code within seconds.
    </p>

    <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
      I’ve been using a variety of tools for my projects: ChatGPT for debugging, Claude when I need context-aware code generation, and V0 or Lovable for frontend starter code. In fact, I got a V0 Pro subscription from an internship, and I probably use it more for my personal tasks than the internship itself.
    </p>

    <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
      This portfolio website you're viewing? It was built using V0 in under 40 minutes. I simply described what I wanted, and with just 4–5 prompts, it was ready to export into my Cursor IDE.
    </p>

    <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
      This is what modern software development — especially web development — has become. It’s insanely efficient compared to manual coding. I believe that’s what will matter most going forward: speed, clarity, and precision.
    </p>

    <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
      Of course, understanding the fundamentals is still crucial. AI can't solve everything — at least, not yet. But leveraging it to handle the repetitive, structural parts of development? That’s just smart engineering.
    </p>
  `,
  },

  "microservices-nodejs-docker": {
    title: "Building Scalable Microservices with Node.js and Docker",
    headline: "MICROSERVICES ARCHITECTURE TRANSFORMS ENTERPRISE SOFTWARE",
    byline: "By Senior Technology Correspondent",
    date: "January 15, 2025",
    readTime: "8 min read",
    category: "TECHNOLOGY",
    image:
      "/placeholder.svg?height=400&width=800&text=Microservices+Architecture",
    content: `
      <p class="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        <span class="text-6xl font-serif font-bold float-left mr-3 leading-none text-gray-900 dark:text-gray-100">I</span>
        n the rapidly evolving landscape of enterprise software development, microservices architecture has emerged as a revolutionary approach to building scalable, maintainable applications. This comprehensive investigation explores how Node.js and Docker have become the cornerstone technologies enabling organizations to transform their monolithic systems into distributed, resilient architectures.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">The Microservices Revolution</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Traditional monolithic applications, while simpler to develop initially, often become unwieldy as they grow. Teams struggle with deployment bottlenecks, technology lock-in, and the inability to scale individual components independently. Microservices architecture addresses these challenges by decomposing applications into smaller, loosely coupled services.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        Each microservice is responsible for a specific business capability and can be developed, deployed, and scaled independently. This approach enables organizations to adopt different technologies for different services, scale components based on demand, and maintain system resilience even when individual services fail.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Node.js: The Perfect Runtime</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Node.js has proven to be an ideal runtime for microservices due to its lightweight nature, excellent performance characteristics, and rich ecosystem. Its event-driven, non-blocking I/O model makes it particularly well-suited for building APIs and handling concurrent requests efficiently.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        The npm ecosystem provides a vast array of modules that accelerate development, while the JavaScript language enables full-stack development teams to work across the entire application stack. This reduces context switching and improves developer productivity significantly.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Docker: Containerization Excellence</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Docker containers provide the perfect packaging mechanism for microservices. They ensure consistency across development, testing, and production environments while providing the isolation necessary for independent service deployment.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        Container orchestration platforms like Kubernetes further enhance the microservices experience by providing service discovery, load balancing, and automated scaling capabilities. This combination creates a robust foundation for enterprise-grade applications.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Implementation Best Practices</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Successful microservices implementation requires careful consideration of service boundaries, data management, and communication patterns. Domain-driven design principles help identify appropriate service boundaries, while API gateways provide centralized routing and cross-cutting concerns.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        Monitoring and observability become crucial in distributed systems. Implementing distributed tracing, centralized logging, and comprehensive metrics collection ensures that teams can effectively debug and optimize their microservices architecture.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">The Future of Enterprise Architecture</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        As organizations continue to embrace digital transformation, microservices architecture with Node.js and Docker will play an increasingly important role. The combination provides the flexibility, scalability, and maintainability required for modern enterprise applications while enabling teams to innovate rapidly and respond to changing business requirements.
      </p>
    `,
  },
  "future-frontend-development": {
    title: "The Future of Frontend Development: Beyond React",
    headline: "NEXT-GENERATION WEB FRAMEWORKS EMERGE",
    byline: "By Innovation Reporter",
    date: "January 10, 2025",
    readTime: "6 min read",
    category: "INNOVATION",
    image: "/placeholder.svg?height=400&width=800&text=Frontend+Frameworks",
    content: `
      <p class="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        <span class="text-6xl font-serif font-bold float-left mr-3 leading-none text-gray-900 dark:text-gray-100">T</span>
        he frontend development landscape is experiencing a renaissance. While React has dominated the ecosystem for nearly a decade, a new generation of frameworks is emerging that promises to reshape how we build web applications. This analysis explores the cutting-edge technologies that are pushing the boundaries of what's possible in frontend development.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">The Performance Revolution</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Modern frameworks like Solid.js and Qwik are challenging the traditional virtual DOM approach with innovative rendering strategies. Solid.js uses fine-grained reactivity to update only the specific DOM nodes that need to change, eliminating the overhead of virtual DOM diffing entirely.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        Qwik takes a different approach with its "resumability" concept, allowing applications to start up instantly by avoiding the need to execute JavaScript on the client until user interaction occurs. This results in dramatically improved Core Web Vitals and user experience metrics.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Web Components Renaissance</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Web Components are experiencing renewed interest as browser support has matured and developer tooling has improved. Frameworks like Lit and Stencil provide excellent developer experiences while generating standards-compliant Web Components that work across any framework or vanilla JavaScript application.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        This approach offers unprecedented interoperability and longevity, as Web Components are built on web standards rather than framework-specific abstractions. Organizations can build component libraries that work across different teams using different frameworks.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">The Rise of Meta-Frameworks</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Meta-frameworks like Next.js, Nuxt, and SvelteKit have evolved beyond simple React wrappers to become comprehensive application platforms. They provide opinionated solutions for routing, data fetching, deployment, and performance optimization.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        The latest generation of meta-frameworks is embracing edge computing and streaming, enabling applications to deliver content faster by processing requests closer to users and streaming HTML as it becomes available.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Developer Experience Evolution</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        The future of frontend development is not just about performance and features—it's about developer experience. Tools like Vite have revolutionized build times, while TypeScript has become the de facto standard for type safety. Hot module replacement, instant feedback loops, and intelligent IDE integration are becoming baseline expectations rather than nice-to-have features.
      </p>
    `,
  },
  "zero-downtime-deployments": {
    title: "Implementing Zero-Downtime Deployments in Production",
    headline: "DEPLOYMENT STRATEGIES REACH NEW HEIGHTS",
    byline: "By Operations Specialist",
    date: "January 5, 2025",
    readTime: "10 min read",
    category: "OPERATIONS",
    image:
      "/placeholder.svg?height=400&width=800&text=Zero+Downtime+Deployment",
    content: `
      <p class="text-lg text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        <span class="text-6xl font-serif font-bold float-left mr-3 leading-none text-gray-900 dark:text-gray-100">I</span>
        n today's always-on digital economy, application downtime is not just inconvenient—it's costly. Industry experts reveal that even minutes of downtime can result in significant revenue loss and damage to user trust. This comprehensive guide explores advanced deployment strategies that ensure continuous service availability while enabling rapid feature delivery.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Blue-Green Deployments</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Blue-green deployment is a technique that reduces downtime and risk by running two identical production environments called Blue and Green. At any time, only one of the environments is live, serving all production traffic. When deploying a new version, you deploy to the inactive environment, test it thoroughly, and then switch traffic over.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        This approach provides instant rollback capabilities and eliminates the complexity of managing application state during deployments. However, it requires maintaining duplicate infrastructure, which can increase costs significantly for resource-intensive applications.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Canary Releases</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Canary releases involve gradually rolling out changes to a small subset of users before making them available to everybody. This technique allows teams to test new features in production with real users while limiting the blast radius of potential issues.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        Modern service mesh technologies like Istio and Linkerd make canary deployments easier to implement by providing sophisticated traffic routing capabilities. Teams can route traffic based on user attributes, geographic location, or random sampling while monitoring key metrics to determine deployment success.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Feature Flags and Progressive Delivery</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Feature flags decouple code deployment from feature release, enabling teams to deploy code to production while keeping new features hidden behind toggles. This approach allows for safer deployments and provides fine-grained control over feature rollouts.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        Progressive delivery combines feature flags with automated monitoring and rollback mechanisms. If key metrics indicate problems with a new feature, the system can automatically disable the feature flag, effectively rolling back the change without requiring a new deployment.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Database Migration Strategies</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
        Database changes often present the biggest challenge for zero-downtime deployments. Techniques like backward-compatible schema changes, database versioning, and the expand-contract pattern help teams modify database schemas without breaking existing application versions.
      </p>
      
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        The expand-contract pattern involves first expanding the schema to support both old and new formats, deploying application changes that can work with both schemas, and then contracting the schema to remove deprecated elements. This multi-step process ensures compatibility throughout the deployment process.
      </p>
      
      <h2 class="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4 mt-8">Monitoring and Observability</h2>
      <p class="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-6 font-serif">
        Successful zero-downtime deployments require comprehensive monitoring and observability. Teams must track application performance, error rates, and business metrics throughout the deployment process. Automated alerting and rollback mechanisms ensure that issues are detected and resolved quickly, maintaining service availability even when problems occur.
      </p>
    `,
  },
};

export default function BlogPost() {
  const [darkMode, setDarkMode] = useState(false);
  const params = useParams();
  const slug = params.slug as string;
  const post = blogPosts[slug as keyof typeof blogPosts];

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  if (!post) {
    return (
      <div className="min-h-screen bg-amber-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4">
            Article Not Found
          </h1>
          <Link href="/">
            <Button className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900">
              Return to Homepage
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 dark:bg-gray-900 transition-all duration-300 newspaper-texture">
      {/* Dark Mode Toggle */}
      <div className="fixed top-6 right-6 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setDarkMode(!darkMode)}
          className="bg-amber-100 dark:bg-gray-800 border-2 border-gray-800 dark:border-gray-300 shadow-lg hover:shadow-xl transition-all duration-300 font-bold"
        >
          {darkMode ? (
            <Sun className="h-4 w-4 text-yellow-600" />
          ) : (
            <Moon className="h-4 w-4 text-gray-800" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="border-b-4 border-gray-900 dark:border-gray-100 bg-amber-100 dark:bg-gray-800 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/">
            <Button
              variant="outline"
              className="bg-transparent border-2 border-gray-900 dark:border-gray-100 font-bold uppercase tracking-wide"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Herald
            </Button>
          </Link>
          <div className="text-2xl font-serif font-black text-gray-900 dark:text-gray-100 uppercase tracking-wide">
            THE DEVELOPER HERALD
          </div>
        </div>
      </nav>

      {/* Article Header */}
      <header className="bg-white dark:bg-gray-800 border-b-4 border-gray-900 dark:border-gray-100 vintage-paper">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-4xl mx-auto">
            <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest mb-4">
              {post.category} • EXCLUSIVE REPORT
            </div>

            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 dark:text-gray-100 mb-6 leading-tight uppercase">
              {post.headline}
            </h1>

            <div className="w-full h-2 bg-gray-900 dark:bg-gray-100 mb-6"></div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400 font-bold uppercase tracking-wide mb-8">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4" />
                <span>{post.byline}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <Image
              src={post.image || "/placeholder.svg"}
              alt={post.title}
              width={800}
              height={400}
              className="w-full h-64 md:h-96 object-cover border-4 border-gray-900 dark:border-gray-100 mb-8"
            />

            <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4">
              {post.title}
            </h2>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <main className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <article className="bg-white dark:bg-gray-800 border-4 border-gray-900 dark:border-gray-100 p-8 md:p-12 vintage-paper">
            <div
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="border-t-4 border-gray-900 dark:border-gray-100 mt-12 pt-8">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600 dark:text-gray-400 font-bold uppercase tracking-wide">
                  Share this article
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-2 border-gray-900 dark:border-gray-100 font-bold uppercase tracking-wide bg-transparent"
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </article>

          {/* Related Articles */}
          <section className="mt-16">
            <div className="border-b-4 border-gray-900 dark:border-gray-100 mb-8 pb-2">
              <h3 className="text-3xl font-serif font-black text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                MORE FROM THE HERALD
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {Object.entries(blogPosts)
                .filter(([key]) => key !== slug)
                .slice(0, 2)
                .map(([key, relatedPost]) => (
                  <Link key={key} href={`/blog/${key}`}>
                    <div className="bg-white dark:bg-gray-800 border-4 border-gray-900 dark:border-gray-100 p-6 hover:shadow-lg transition-all duration-300 cursor-pointer vintage-paper">
                      <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest mb-2">
                        {relatedPost.category}
                      </div>
                      <h4 className="text-xl font-serif font-black text-gray-900 dark:text-gray-100 mb-3 leading-tight uppercase">
                        {relatedPost.headline}
                      </h4>
                      <div className="w-full h-1 bg-gray-900 dark:bg-gray-100 mb-4"></div>
                      <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-wide mb-2">
                        {relatedPost.byline} • {relatedPost.date}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400 font-bold uppercase">
                        <Clock className="h-3 w-3" />
                        {relatedPost.readTime}
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-8 border-double border-gray-900 dark:border-gray-100 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 transition-all duration-300 mt-16">
        <div className="container mx-auto px-6 py-8">
          <div className="text-center">
            <div className="text-xs font-bold uppercase tracking-widest mb-2">
              ────────────────────────────────────
            </div>
            <p className="text-lg font-serif font-bold uppercase tracking-wide">
              Published by Ashwajit Tayade • 2025
            </p>
            <div className="text-xs font-bold uppercase tracking-widest mt-2">
              &quot;Code is Poetry Written in Logic&quot;
            </div>
            <div className="text-xs font-bold uppercase tracking-widest mt-4">
              ────────────────────────────────────
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
