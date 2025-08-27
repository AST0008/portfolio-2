"use client";

import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import AboutSection from "@/components/about"
import HeaderSection from "@/components/header"
import ExperienceSection from "@/components/experience"
import ProjectSection from "@/components/project"
import { skills, blogPosts } from "@/lib/data"
import {
  Moon,
  Sun,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code2,
  MapPin,
  Calendar,
  ArrowRight,
  Building,
  Clock,
  Menu,
  X,
  Search,
  Filter,
  ChevronUp,
  Star,
  Eye,
  Users,
  Award,
  Zap,
} from "lucide-react";
import Link from "next/link";


interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function EnhancedVintageNewspaperPortfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [typewriterText, setTypewriterText] = useState("");

  const headerRef = useRef<HTMLElement | null>(null);
  const aboutRef = useRef<HTMLElement | null>(null);
  const experienceRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);
  const blogRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);

  // Custom hook for intersection observer
  const useIntersectionObserver = (
    ref: React.RefObject<HTMLElement>,
    options: IntersectionObserverInit = {}
  ) => {
    const [isIntersecting, setIsIntersecting] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsIntersecting(entry.isIntersecting);
        },
        { threshold: 0.1, ...options }
      );

      if (ref.current) {
        observer.observe(ref.current);
      }

      return () => observer.disconnect();
    }, [ref, options]);

    return isIntersecting;
  };

  // Initialize dark mode with system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
    const initialTheme = savedTheme || systemTheme;

    setDarkMode(initialTheme === "dark");
    document.documentElement.classList.toggle("dark", initialTheme === "dark");

    // Simulate loading
    setTimeout(() => setIsLoading(false), 1500);
  }, []);

  // Handle dark mode toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  // Typewriter effect for main headline
  useEffect(() => {
    const text = "Ashwajit Tayade";
    const iRef = { current: 0 };
    const strRef = { current: "" };
    setTypewriterText("");

    const timer = setInterval(() => {
      if (iRef.current < text.length) {
        strRef.current += text.charAt(iRef.current);
        setTypewriterText(strRef.current);
        iRef.current++;
      } else {
        clearInterval(timer);
      }
    }, 150);

    return () => clearInterval(timer);
  }, []);

  // Scroll handling for navigation and scroll-to-top
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      setShowScrollTop(scrolled > 400);

      // Update active section
      const sections = [
        { name: "home", ref: headerRef },
        { name: "about", ref: aboutRef },
        { name: "experience", ref: experienceRef },
        { name: "projects", ref: projectsRef },
        { name: "blog", ref: blogRef },
        { name: "contact", ref: contactRef },
      ];

      sections.forEach((section) => {
        if (section.ref.current) {
          const rect = section.ref.current.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section.name);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll to section
  const scrollToSection = (ref: React.RefObject<HTMLElement | null>) => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setShowNav(false);
  };

  // Form validation
  const validateForm = (): FormErrors => {
    const errors: FormErrors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Email is invalid";
    }
    if (!formData.message.trim()) {
      errors.message = "Message is required";
    } else if (formData.message.length < 10) {
      errors.message = "Message must be at least 10 characters";
    }
    return errors;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setFormErrors({});

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitting(false);
  };


  if (isLoading) {
    return (
      <div className="min-h-screen bg-amber-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl font-serif font-black text-gray-900 dark:text-gray-100 mb-4 animate-pulse">
            THE DEVELOPER HERALD
          </div>
          <div className="text-xl text-gray-600 dark:text-gray-400 font-serif">
            Loading today's edition...
          </div>
          <div className="mt-4 w-64 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gray-900 dark:bg-gray-100 rounded-full animate-pulse"
              style={{ width: "60%" }}
            ></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 dark:bg-gray-900 transition-all duration-300 newspaper-texture">
      {/* Floating Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 bg-amber-100/95 dark:bg-gray-800/95 backdrop-blur-sm border-b-2 border-gray-900 dark:border-gray-100 transition-all duration-300 ${showNav ? "translate-y-0" : "-translate-y-full md:translate-y-0"
          }`}
      >
        <div className="container mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="font-serif font-black text-xl text-gray-900 dark:text-gray-100">
              THE DEVELOPER HERALD
            </div>

            <div className="hidden md:flex items-center space-x-6">
              {[
                { name: "Home", ref: headerRef, id: "home" },
                { name: "About", ref: aboutRef, id: "about" },
                { name: "Experience", ref: experienceRef, id: "experience" },
                { name: "Projects", ref: projectsRef, id: "projects" },
                { name: "Blog", ref: blogRef, id: "blog" },
                { name: "Contact", ref: contactRef, id: "contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.ref)}
                  className={`text-sm font-bold uppercase tracking-wide transition-colors duration-300 hover:text-gray-600 dark:hover:text-gray-300 ${activeSection === item.id
                    ? "text-gray-900 dark:text-gray-100"
                    : "text-gray-700 dark:text-gray-400"
                    }`}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDarkMode(!darkMode)}
                className="bg-amber-100 dark:bg-gray-800 border-2 border-gray-800 dark:border-gray-300"
              >
                {darkMode ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowNav(!showNav)}
                className="md:hidden bg-amber-100 dark:bg-gray-800 border-2 border-gray-800 dark:border-gray-300"
              >
                {showNav ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden mt-4 pb-4 border-t-2 border-gray-900 dark:border-gray-100 ${showNav ? "block" : "hidden"
              }`}
          >
            <div className="grid grid-cols-2 gap-3 mt-4">
              {[
                { name: "Home", ref: headerRef, id: "home" },
                { name: "About", ref: aboutRef, id: "about" },
                { name: "Experience", ref: experienceRef, id: "experience" },
                { name: "Projects", ref: projectsRef, id: "projects" },
                { name: "Blog", ref: blogRef, id: "blog" },
                { name: "Contact", ref: contactRef, id: "contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.ref)}
                  className="text-sm font-bold uppercase tracking-wide text-left py-2 px-3 rounded border-2 border-gray-900 dark:border-gray-100 hover:bg-gray-900 hover:text-white dark:hover:bg-gray-100 dark:hover:text-gray-900 transition-colors duration-300"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 right-6 z-50 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 p-3 rounded-full shadow-lg animate-bounce"
        >
          <ChevronUp className="h-5 w-5" />
        </Button>
      )}

      <HeaderSection headerRef={headerRef} typewriterText={typewriterText} />
      <main className="container mx-auto px-6 py-12">
        <AboutSection aboutRef={aboutRef} />
        <ExperienceSection experienceRef={experienceRef} />
        <ProjectSection projectsRef={projectsRef} />



        {/* Tech Insights */}
        <section ref={blogRef} className="mb-16">
          <div className="border-b-4 border-gray-900 dark:border-gray-100 mb-8 pb-2">
            <div className="flex items-center gap-4">
              <h2 className="text-4xl font-serif font-black text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                TECH INSIGHTS
              </h2>
              <div className="flex-1 border-t-2 border-gray-900 dark:border-gray-100"></div>
              <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest">
                INDUSTRY PERSPECTIVES
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <div
                key={index}
                className={`bg-white dark:bg-gray-800 p-6 border-4 border-gray-900 dark:border-gray-100 vintage-paper hover:shadow-lg transition-all ${index % 2 === 0 ? "rotate-1" : "-rotate-1"
                  } hover:rotate-0`}
              >
                <div className="border-b-4 border-gray-900 dark:border-gray-100 mb-4 pb-3">
                  <h4 className="text-lg font-serif font-bold text-gray-900 dark:text-gray-100">
                    {post.headline}
                  </h4>
                  <p className="text-xs text-gray-700 dark:text-gray-300 italic">
                    {post.byline}
                  </p>
                </div>

                <div className="mb-4">
                  <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-2">
                    {post.title}
                  </h3>
                  <p className="text-base text-gray-800 dark:text-gray-200 font-serif">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <div className="text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1">
                    {post.category}
                  </div>
                  <div className="flex gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center border-t-2 border-gray-900 dark:border-gray-100 pt-3">
                  <div className="flex gap-2">
                    <div className="flex items-center gap-1 text-sm text-gray-800 dark:text-gray-200">
                      <Eye className="h-4 w-4" /> {post.views}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-800 dark:text-gray-200">
                      <Star className="h-4 w-4" /> {post.likes}
                    </div>
                  </div>
                  <Link href={`/blog/${post.id}`} passHref legacyBehavior>
                    <Button className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 px-3 py-1 text-sm flex items-center gap-1">
                      Read More <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 px-6 py-3 text-base flex items-center gap-2 mx-auto">
              View All Articles <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </section>

        {/* Contact Section */}
        <section ref={contactRef} className="mb-16">
          <div className="border-b-4 border-gray-900 dark:border-gray-100 mb-8 pb-2">
            <div className="flex items-center gap-4">
              <h2 className="text-4xl font-serif font-black text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                CONTACT DESK
              </h2>
              <div className="flex-1 border-t-2 border-gray-900 dark:border-gray-100"></div>
              <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest">
                GET IN TOUCH
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="bg-white  dark:bg-gray-800  p-8 border-4 border-gray-900 dark:border-gray-100 vintage-paper ">
              <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-bold text-gray-900 dark:text-gray-100 mb-2"
                  >
                    Full Name
                  </label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className="border-2 border-gray-900 dark:border-gray-100 bg-transparent"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                  {formErrors.name && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {formErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-bold text-gray-900 dark:text-gray-100 mb-2"
                  >
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="border-2 border-gray-900 dark:border-gray-100 bg-transparent"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {formErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-bold text-gray-900 dark:text-gray-100 mb-2"
                  >
                    Your Message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Type your message here..."
                    className="border-2 border-gray-900 dark:border-gray-100 bg-transparent min-h-[150px]"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                  {formErrors.message && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {formErrors.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 py-3 text-base flex items-center justify-center gap-2"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Zap className="h-4 w-4" />
                    </>
                  )}
                </Button>
              </form>
            </div>

            <div className="flex flex-col gap-8">
              <div className="bg-white dark:bg-gray-800 p-8 border-4 border-gray-900 dark:border-gray-100 vintage-paper mb-8">
                <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Contact Information
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="bg-amber-200 dark:bg-amber-800 p-2 border-2 border-gray-900 dark:border-gray-100">
                      <Mail className="h-5 w-5 text-gray-900 dark:text-gray-100" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
                        Email
                      </h4>
                      <a
                        href="mailto:ashwajit@example.com"
                        className="text-base text-gray-800 dark:text-gray-200 font-serif hover:underline"
                      >
                        ashwajit@example.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-amber-200 dark:bg-amber-800 p-2 border-2 border-gray-900 dark:border-gray-100">
                      <MapPin className="h-5 w-5 text-gray-900 dark:text-gray-100" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
                        Location
                      </h4>
                      <p className="text-base text-gray-800 dark:text-gray-200 font-serif">
                        Mumbai, India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-amber-200 dark:bg-amber-800 p-2 border-2 border-gray-900 dark:border-gray-100">
                      <Clock className="h-5 w-5 text-gray-900 dark:text-gray-100" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900 dark:text-gray-100 uppercase tracking-wider">
                        Availability
                      </h4>
                      <p className="text-base text-gray-800 dark:text-gray-200 font-serif">
                        Monday - Friday: 9AM - 6PM IST
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-8 border-4 border-gray-900 dark:border-gray-100 vintage-paper">
                <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-4">
                  Connect With Me
                </h3>

                <div className="flex gap-4">
                  <a
                    href="#"
                    className="bg-amber-200 dark:bg-amber-800 p-3 border-2 border-gray-900 dark:border-gray-100 hover:bg-amber-300 dark:hover:bg-amber-700 transition-colors"
                  >
                    <Github className="h-6 w-6 text-gray-900 dark:text-gray-100" />
                  </a>
                  <a
                    href="#"
                    className="bg-amber-200 dark:bg-amber-800 p-3 border-2 border-gray-900 dark:border-gray-100 hover:bg-amber-300 dark:hover:bg-amber-700 transition-colors"
                  >
                    <Linkedin className="h-6 w-6 text-gray-900 dark:text-gray-100" />
                  </a>
                  <a
                    href="#"
                    className="bg-amber-200 dark:bg-amber-800 p-3 border-2 border-gray-900 dark:border-gray-100 hover:bg-amber-300 dark:hover:bg-amber-700 transition-colors"
                  >
                    <Mail className="h-6 w-6 text-gray-900 dark:text-gray-100" />
                  </a>
                </div>

                <div className="mt-6">
                  <h4 className="text-lg font-serif font-bold text-gray-900 dark:text-gray-100 mb-2">
                    Technical Skills
                  </h4>
                  <div className="space-y-3">
                    {skills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                            {skill.name}
                          </span>
                          <span className="text-sm text-gray-700 dark:text-gray-300">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div
                            className="bg-gray-900 dark:bg-gray-100 h-2 rounded-full"
                            style={{ width: `${skill.level}%` }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-gray-800 text-white dark:text-gray-200 py-12 border-t-8 border-double border-amber-100 dark:border-gray-700">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-2">
                THE DEVELOPER HERALD
              </h3>
              <p className="text-amber-200 dark:text-amber-300 font-serif italic">
                "All the Code That's Fit to Print"
              </p>
            </div>

            <div className="text-center">
              <p className="mb-2">
                © 2025 Ashwajit Tayade. All Rights Reserved.
              </p>
              <div className="flex justify-center gap-4">
                <a href="#" className="hover:text-amber-300 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="hover:text-amber-300 transition-colors">
                  Terms of Service
                </a>
                <a href="#" className="hover:text-amber-300 transition-colors">
                  Contact
                </a>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href="#"
                className="bg-amber-200 dark:bg-amber-800 p-2 border-2 border-amber-300 dark:border-amber-700 text-gray-900 dark:text-gray-100 hover:bg-amber-300 dark:hover:bg-amber-700 transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-amber-200 dark:bg-amber-800 p-2 border-2 border-amber-300 dark:border-amber-700 text-gray-900 dark:text-gray-100 hover:bg-amber-300 dark:hover:bg-amber-700 transition-colors"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="bg-amber-200 dark:bg-amber-800 p-2 border-2 border-amber-300 dark:border-amber-700 text-gray-900 dark:text-gray-100 hover:bg-amber-300 dark:hover:bg-amber-700 transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm">
            <p>
              This digital publication is handcrafted with React, TypeScript,
              Tailwind CSS, and Next.js. Printed on{" "}
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
              .
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
