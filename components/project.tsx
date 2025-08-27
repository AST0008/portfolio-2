import { allProjects, featuredProjects, filterCategories } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  import {useState} from "react"

export default function ProjectSection({projectsRef} : {projectsRef:any}) {
    const [projectFilter, setProjectFilter] = useState("all");
    const [searchTerm, setSearchTerm] = useState("");
    
  // Filter projects based on category and search term
  const filteredProjects = allProjects.filter((project) => {
    const matchesCategory =
      projectFilter === "all" || project.category === projectFilter;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tech.some((tech) =>
        tech.toLowerCase().includes(searchTerm.toLowerCase())
      );
    return matchesCategory && matchesSearch;
  });
    return (

        <section ref={projectsRef} className="mb-16">
            <div className="border-b-4 border-gray-900 dark:border-gray-100 mb-8 pb-2">
                <div className="flex items-center gap-4">
                    <h2 className="text-4xl font-serif font-black text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                        PROJECT PORTFOLIO
                    </h2>
                    <div className="flex-1 border-t-2 border-gray-900 dark:border-gray-100"></div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest">
                        INNOVATION SPOTLIGHT
                    </div>
                </div>
            </div>

            {/* Featured Projects */}
            <div className="mb-12">
                <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-6 text-center">
                    FEATURED DEVELOPMENTS
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {featuredProjects.map((project, index) => (
                        <div
                            key={index}
                            className={`${project.color} ${project.hoverColor} p-6 border-4 border-gray-900 dark:border-gray-100 vintage-paper transition-all duration-300 ${project.rotation} hover:rotate-0`}
                        >
                            <div className="mb-4">
                                <div className="bg-gray-200 dark:bg-gray-700 border-2 border-gray-900 dark:border-gray-100 aspect-video flex items-center justify-center">
                                    <div className="text-gray-900 dark:text-gray-100 font-bold">
                                        {project.image}
                                    </div>
                                </div>
                            </div>

                            <div className="border-b-2 border-gray-900 dark:border-gray-100 pb-2 mb-3">
                                <h4 className="text-lg font-serif font-bold text-gray-900 dark:text-gray-100">
                                    {project.headline}
                                </h4>
                                <p className="text-xs text-gray-700 dark:text-gray-300 italic">
                                    {project.byline}
                                </p>
                            </div>

                            <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-2">
                                {project.title}
                            </h3>
                            <p className="text-base text-gray-800 dark:text-gray-200 mb-4 font-serif">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs bg-amber-200 dark:bg-amber-800 text-gray-900 dark:text-gray-100 px-2 py-1 border border-gray-900 dark:border-gray-100"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center mt-4">
                                <div className="flex gap-4">
                                    <div className="flex items-center gap-1 text-sm text-gray-800 dark:text-gray-200">
                                        <Star className="h-4 w-4" /> {project.stats.stars}
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-gray-800 dark:text-gray-200">
                                        <Eye className="h-4 w-4" /> {project.stats.views}
                                    </div>
                                    <div className="flex items-center gap-1 text-sm text-gray-800 dark:text-gray-200">
                                        <Users className="h-4 w-4" /> {project.stats.forks}
                                    </div>
                                </div>
                                <Button className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 px-3 py-1 text-sm flex items-center gap-1">
                                    Explore <ExternalLink className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* All Projects */}
            <div>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-gray-100">
                        PROJECT ARCHIVES
                    </h3>

                    <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                        <div className="relative w-full sm:w-64">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                            <Input
                                placeholder="Search projects..."
                                className="pl-10 border-2 border-gray-900 dark:border-gray-100 bg-transparent"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="flex items-center gap-2">
                            <Filter className="h-5 w-5 text-gray-900 dark:text-gray-100" />
                            <div className="flex flex-wrap gap-2">
                                {filterCategories.map((category) => (
                                    <Button
                                        key={category}
                                        variant={
                                            projectFilter === category ? "default" : "outline"
                                        }
                                        className={`capitalize px-3 py-1 text-sm border-2 border-gray-900 dark:border-gray-100 ${projectFilter === category
                                            ? "bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900"
                                            : "bg-transparent hover:bg-amber-200 dark:hover:bg-gray-700"
                                            }`}
                                        onClick={() => setProjectFilter(category)}
                                    >
                                        {category}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={index}
                            className="bg-white dark:bg-gray-800 p-6 border-4 border-gray-900 dark:border-gray-100 vintage-paper hover:shadow-lg transition-all"
                        >
                            <div className="mb-4">
                                <div className="bg-gray-200 dark:bg-gray-700 border-2 border-gray-900 dark:border-gray-100 aspect-video flex items-center justify-center">
                                    <div className="text-gray-900 dark:text-gray-100 font-bold">
                                        {project.image}
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-serif font-bold text-gray-900 dark:text-gray-100">
                                    {project.title}
                                </h3>
                                <span className="text-xs bg-amber-200 dark:bg-amber-800 text-gray-900 dark:text-gray-100 px-2 py-1 border border-gray-900 dark:border-gray-100 uppercase">
                                    {project.category}
                                </span>
                            </div>

                            <p className="text-base text-gray-800 dark:text-gray-200 mb-4 font-serif">
                                {project.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.tech.slice(0, 3).map((tech, i) => (
                                    <span
                                        key={i}
                                        className="text-xs bg-amber-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-2 py-1 border border-gray-900 dark:border-gray-100"
                                    >
                                        {tech}
                                    </span>
                                ))}
                                {project.tech.length > 3 && (
                                    <span className="text-xs bg-amber-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 px-2 py-1 border border-gray-900 dark:border-gray-100">
                                        +{project.tech.length - 3}
                                    </span>
                                )}
                            </div>

                            <div className="flex justify-between items-center">
                                <div className="flex gap-2">
                                    <div className="flex items-center gap-1 text-xs text-gray-800 dark:text-gray-200">
                                        <Star className="h-3 w-3" /> {project.stats.stars}
                                    </div>
                                    <div className="flex items-center gap-1 text-xs text-gray-800 dark:text-gray-200">
                                        <Users className="h-3 w-3" /> {project.stats.forks}
                                    </div>
                                </div>
                                <Button className="bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300 px-3 py-1 text-xs flex items-center gap-1">
                                    View <ExternalLink className="h-3 w-3" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredProjects.length === 0 && (
                    <div className="text-center py-12 border-4 border-dashed border-gray-900 dark:border-gray-100">
                        <p className="text-xl font-serif text-gray-800 dark:text-gray-200">
                            No projects found matching your criteria
                        </p>
                        <Button
                            className="mt-4 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-700 dark:hover:bg-gray-300"
                            onClick={() => {
                                setProjectFilter("all");
                                setSearchTerm("");
                            }}
                        >
                            Reset Filters
                        </Button>
                    </div>
                )}
            </div>
        </section>
    )
}