import Link from "next/link";

export default function BlogSection() {
    const posts = [
        {
            category: "DATA ENGINEERING",
            categoryColor: "bg-orange-500",
            bgGradient: "from-orange-600 to-red-700",
            date: "Jan 10, 2026",
            readTime: "6 min read",
            title: "The Hidden Cost of Unoptimized Storage Tiers",
            description: "Moving from Hot to Cold storage: When to automate lifecycle policies.",
        },
        {
            category: "FINOPS STRATEGY",
            categoryColor: "bg-blue-500",
            bgGradient: "from-blue-600 to-cyan-700",
            date: "Oct 12, 2025",
            readTime: "5 min read",
            title: "Stop Burning Money on Idle Databricks Clusters",
            description: "Why auto-termination isn't enough. Learn how to implement predictive scheduling for 40% savings.",
        },
        {
            category: "PERFORMANCE",
            categoryColor: "bg-pink-500",
            bgGradient: "from-pink-600 to-purple-700",
            date: "Nov 08, 2025",
            readTime: "7 min read",
            title: "Detecting Long-Running Queries Before They Kill Your Budget",
            description: "A deep dive into setting up real-time kill switches for runaway SQL queries in Snowflake.",
        },
    ];

    return (
        <section className="py-24 bg-neutral-900">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="flex items-center justify-between mb-12">
                    <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">
                        FROM THE BLOG
                    </span>
                    <Link
                        href="#blog"
                        className="text-sm font-medium text-pink-400 hover:text-pink-300 transition-colors flex items-center gap-1"
                    >
                        View all →
                    </Link>
                </div>

                {/* Blog Cards Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {posts.map((post) => (
                        <Link
                            key={post.title}
                            href="#"
                            className="group block bg-slate-800/50 rounded-2xl border border-slate-700/50 overflow-hidden hover:border-slate-600 transition-all duration-300"
                        >
                            {/* Card Header with Gradient */}
                            <div className={`relative h-32 bg-gradient-to-br ${post.bgGradient} p-4`}>
                                <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold text-white ${post.categoryColor}`}>
                                    {post.category}
                                </span>
                            </div>

                            {/* Card Content */}
                            <div className="p-6">
                                <div className="flex items-center gap-3 text-xs text-slate-500 mb-3">
                                    <span>○ {post.date}</span>
                                    <span>📖 {post.readTime}</span>
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                    {post.description}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
