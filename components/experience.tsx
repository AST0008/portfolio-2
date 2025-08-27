import Image from "next/image"
import { MapPin, Calendar, Building, Award } from "lucide-react"
import { experiences } from "@/lib/data";
export default function ExperienceSection({ experienceRef }: { experienceRef: any}) {
    return (
        <section ref={experienceRef} className="mb-16">
            <div className="border-b-4 border-gray-900 dark:border-gray-100 mb-8 pb-2">
                <div className="flex items-center gap-4">
                    <h2 className="text-4xl font-serif font-black text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                        CAREER CHRONICLE
                    </h2>
                    <div className="flex-1 border-t-2 border-gray-900 dark:border-gray-100"></div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest">
                        INDUSTRY INSIGHTS
                    </div>
                </div>
            </div>

            <div className="space-y-8">
                {experiences.map((exp, index) => (
                    <div
                        key={index}
                        className={`bg-white dark:bg-gray-800 p-8 border-4 border-gray-900 dark:border-gray-100 vintage-paper relative ${index % 2 === 0 ? "rotate-1" : "-rotate-1"
                            } transition-transform hover:rotate-0`}
                    >
                        <div className="absolute top-4 right-4 flex gap-2">
                            {exp.stats && (
                                <>
                                    <div className="text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1">
                                        {exp.stats.projects} PROJECTS
                                    </div>
                                    <div className="text-xs bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 px-2 py-1">
                                        {exp.stats.users} USERS
                                    </div>
                                </>
                            )}
                        </div>

                        <div className="mb-6">
                            <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 mb-1 leading-tight">
                                {exp.position}
                            </h3>
                            <div className="flex items-center gap-4 mb-3">
                                <div className="flex items-center gap-1 text-sm font-bold text-gray-700 dark:text-gray-300">
                                    <Building className="h-4 w-4" />
                                    {exp.company}
                                </div>
                                <div className="flex items-center gap-1 text-sm font-bold text-gray-700 dark:text-gray-300">
                                    <MapPin className="h-4 w-4" />
                                    {exp.location}
                                </div>
                                <div className="flex items-center gap-1 text-sm font-bold text-gray-700 dark:text-gray-300">
                                    <Calendar className="h-4 w-4" />
                                    {exp.duration}
                                </div>
                            </div>
                            <div className="w-full h-1 bg-gray-900 dark:bg-gray-100 mb-4"></div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            <div className="lg:col-span-2">
                                <p className="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
                                    {exp.description}
                                </p>

                                <div className="mt-4">
                                    <h4 className="text-lg font-serif font-bold text-gray-900 dark:text-gray-100 mb-2">
                                        Notable Achievements:
                                    </h4>
                                    <ul className="list-disc pl-5 space-y-1">
                                        {exp.achievements.map((achievement, i) => (
                                            <li
                                                key={i}
                                                className="text-base text-gray-800 dark:text-gray-200 font-serif"
                                            >
                                                {achievement}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div>
                                <h4 className="text-lg font-serif font-bold text-gray-900 dark:text-gray-100 mb-2">
                                    Technologies:
                                </h4>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {exp.technologies.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="text-xs bg-amber-200 dark:bg-amber-800 text-gray-900 dark:text-gray-100 px-3 py-1 border border-gray-900 dark:border-gray-100"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-6 bg-amber-100 dark:bg-gray-700 p-4 border-2 border-dashed border-gray-900 dark:border-gray-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Award className="h-5 w-5 text-gray-900 dark:text-gray-100" />
                                        <h4 className="font-serif font-bold text-gray-900 dark:text-gray-100">
                                            Key Metrics:
                                        </h4>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-gray-800 dark:text-gray-200">
                                                Project Completion
                                            </span>
                                            <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                                                100%
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-gray-800 dark:text-gray-200">
                                                System Uptime
                                            </span>
                                            <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                                                {exp.stats.uptime}
                                            </span>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <span className="text-sm text-gray-800 dark:text-gray-200">
                                                Team Size
                                            </span>
                                            <span className="text-sm font-bold text-gray-900 dark:text-gray-100">
                                                6-8 members
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>

    )
}
