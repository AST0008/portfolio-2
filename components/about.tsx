import Image from "next/image"
export default function AboutSection({ aboutRef }: { aboutRef: any }) {
    return (



        <section ref={aboutRef} className="mb-24 px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <header className="mb-12 border-b-4 border-gray-900 dark:border-gray-100 pb-4">
                <div className="flex items-center gap-4">
                    <h2 className="text-4xl font-serif font-black text-gray-900 dark:text-gray-100 uppercase tracking-wide">
                        Developer Profile
                    </h2>

                    <div className="flex-1 border-t-2 border-gray-900 dark:border-gray-100"></div>
                    <span className="text-xs text-gray-600 dark:text-gray-400 font-bold uppercase tracking-widest">
                        Exclusive Interview
                    </span>
                </div>
            </header>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
                {/* Article Content */}
                <article className="lg:col-span-2 bg-white dark:bg-gray-800 p-8 border-4 border-gray-900 dark:border-gray-100 vintage-paper shadow-lg rounded-lg">
                    <header className="mb-6">
                        <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-gray-100 leading-tight mb-2">
                            Local Developer Makes Waves in Tech Industry
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-bold uppercase tracking-wide mb-4">
                            By Staff Reporter • Mumbai Bureau • January 2025
                        </p>
                        <hr className="h-1 bg-gray-900 dark:bg-gray-100 mb-6" />
                    </header>

                    <div className="columns-1 md:columns-2 gap-8 text-left">
                        <p className="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
                            <span className="text-6xl font-serif font-bold float-left mr-2 leading-none text-gray-900 dark:text-gray-100">
                                A
                            </span>
                            shwajit Tayade, a passionate full-stack developer with over
                            five years of experience, has been making significant
                            contributions to the technology sector through his innovative
                            approach to software development.
                        </p>
                        <p className="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
                            Specializing in modern web technologies, Tayade has
                            demonstrated a keen eye for crafting digital experiences that
                            not only function seamlessly but also captivate users across
                            diverse platforms and industries.
                        </p>
                        <p className="text-base text-gray-800 dark:text-gray-200 leading-relaxed mb-4 font-serif">
                            Ashwajit remains deeply committed to continuous learning and
                            giving back to the community, inspiring and mentoring the next
                            generation of developers.
                        </p>
                    </div>
                </article>

                {/* Profile Image Card */}
                <aside className="lg:col-span-2 flex items-center justify-center">
                    <div className="relative w-full max-w-md p-6 bg-amber-100 dark:bg-gray-900 border-8 border-gray-900 dark:border-gray-100 shadow-xl vintage-paper rounded-lg text-center">
                        <div className="absolute top-4 left-1/2 -translate-x-1/2 text-4xl font-extrabold font-serif tracking-widest text-red-900 dark:text-red-400 drop-shadow-lg uppercase z-10 select-none">
                            Most Wanted
                        </div>
                        <Image
                            src="/profile.jpg"
                            alt="Ashwajit Developer Profile"
                            width={400}
                            height={500}
                            className="rounded-sm border-4 border-gray-900 dark:border-gray-100 grayscale contrast-125 brightness-90 shadow-2xl mt-20 mb-8 object-cover w-full h-[400px]"
                            style={{ objectPosition: "center top" }}
                        />
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xl font-bold font-serif tracking-wider text-gray-900 dark:text-gray-100 bg-amber-200 dark:bg-gray-800 px-6 py-2 border-4 border-gray-900 dark:border-gray-100 rounded shadow-md uppercase z-10 select-none">
                            Reward If Found
                        </div>
                    </div>
                </aside>
            </div>
        </section>)
}
