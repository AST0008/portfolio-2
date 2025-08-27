import Image from "next/image"
import {MapPin, Calendar} from "lucide-react"
export default function HeaderSection({ headerRef, typewriterText }: { headerRef: any, typewriterText:any }) {
    return (
        <header
            ref={headerRef}
            className="border-b-8 border-double border-gray-900 dark:border-gray-100 bg-amber-100 dark:bg-gray-800 transition-all duration-300 vintage-paper pt-16 md:pt-8"
        >
            <div className="container mx-auto px-6 py-8">
                <div className="text-center border-b-4 border-gray-900 dark:border-gray-100 pb-6 mb-6">
                    <div className="flex justify-between items-center mb-4 text-xs text-gray-700 dark:text-gray-400 font-bold uppercase tracking-wider">
                        <div className="flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            <span>Mumbai, India</span>
                        </div>
                        <div className="text-center">
                            <div>Weather: Partly Cloudy, 28°C</div>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            <span>January 2025</span>
                        </div>
                    </div>

                    <div className="border-4 border-gray-900 dark:border-gray-100 p-4 mb-4 bg-white dark:bg-gray-800">
                        <h1 className="text-5xl md:text-9xl font-serif font-black text-gray-900 dark:text-gray-100 mb-2 tracking-tighter leading-none">
                            THE DEVELOPER HERALD
                        </h1>
                        <div className="flex justify-between items-center text-xs text-gray-700 dark:text-gray-400 font-bold uppercase tracking-widest">
                            <span>"All the Code That's Fit to Print"</span>
                            <span>•</span>
                            <span>Established 2020</span>
                            <span>•</span>
                            <span>Vol. 5, No. 1</span>
                        </div>
                    </div>

                    <div className="border-t-2 border-b-2 border-gray-900 dark:border-gray-100 py-2 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900">
                        <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest">
                            <span>Daily Edition</span>
                            <span>•</span>
                            <span>Price: Free & Open Source</span>
                            <span>•</span>
                            <span>Circulation: Global</span>
                        </div>
                    </div>
                </div>

                <div className="text-center">
                    <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest mb-2">
                        FEATURED DEVELOPER
                    </div>
                    <h2 className="text-5xl md:text-6xl font-serif font-black text-gray-900 dark:text-gray-100 mb-3 leading-tight min-h-[1.2em]">
                        {typewriterText}
                        <span className="animate-pulse">|</span>
                    </h2>
                    <div className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest mb-3">
                        ────────────────────────────────────
                    </div>
                    <p className="text-2xl text-gray-800 dark:text-gray-200 font-serif italic font-medium leading-tight">
                        "Crafting Scalable, Thoughtful Software"
                    </p>
                    <div className="mt-4 text-sm text-gray-700 dark:text-gray-300 font-bold uppercase tracking-wide">
                        Full-Stack Developer • Open Source Contributor • Tech Innovator
                    </div>

                    {/* Stats Row */}
                    <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto">
                        <div className="text-center p-3 border-2 border-gray-900 dark:border-gray-100 bg-white dark:bg-gray-800">
                            <div className="text-2xl font-serif font-black text-gray-900 dark:text-gray-100">
                                5+
                            </div>
                            <div className="text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                                Years
                            </div>
                        </div>
                        <div className="text-center p-3 border-2 border-gray-900 dark:border-gray-100 bg-white dark:bg-gray-800">
                            <div className="text-2xl font-serif font-black text-gray-900 dark:text-gray-100">
                                50+
                            </div>
                            <div className="text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                                Projects
                            </div>
                        </div>
                        <div className="text-center p-3 border-2 border-gray-900 dark:border-gray-100 bg-white dark:bg-gray-800">
                            <div className="text-2xl font-serif font-black text-gray-900 dark:text-gray-100">
                                1K+
                            </div>
                            <div className="text-xs font-bold uppercase tracking-wide text-gray-600 dark:text-gray-400">
                                Stars
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>

    )
}
