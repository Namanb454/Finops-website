import Link from "next/link";

export default function ViduraSection() {
    const capabilities = [
        {
            title: "Ingest cost and performance data",
            description: "Connect to Snowflake, Databricks, BigQuery, Redshift and more. Vidura ingests metadata, query logs, and job metrics automatically."
        },
        {
            title: "Explain what happened and why",
            description: "Vidura explains the root cause behind every cost spike and performance issue with full data lineage."
        },
        {
            title: "Detect anomalies in real-time",
            description: "Continuous monitoring detects drift, idle resources, and spend spikes before they impact your budget."
        },
        {
            title: "Surface actionable recommendations",
            description: "Get AI-powered optimization suggestions with clear ROI estimates and implementation steps."
        },
        {
            title: "Track every transformation",
            description: "Full tracking of data history so every insight is transparent and traceable back to source."
        },
    ];

    return (
        <section id="vidura" className="section bg-neutral-900 relative overflow-hidden">
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-20">
                <div className="absolute inset-0" style={{
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
                                     linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px'
                }} />
            </div>

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="inline-block px-4 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4 font-[playfair_display]">
                        THE INTELLIGENCE LAYER
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[inter] font-normal text-white leading-tight mb-4">
                        Meet Vidura
                        <br />
                        <span className="text-slate-400">The brain that learns every day</span>
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-8">
                        Quper's explainability engine that helps you understand the "why"
                        behind every metric. Observe, explain, and optimize with confidence.
                    </p>
                    <Link href="#contact" className="btn-primary">
                        Talk to us
                    </Link>
                </div>

                {/* Visual Dashboard Area */}
                <div className="relative mb-16">
                    <div className="bg-neutral-900 rounded-2xl border-0 border-slate-700/50 shadow-2xl shadow-blue-600/50 p-8 min-h-[320px]">
                        {/* Floating Elements Grid */}
                        <div className="relative h-64 flex items-center justify-center">
                            {/* Center Hub - Vidura */}
                            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                                <div className="w-16 h-16 rounded-2xl bg-slate-700 border border-slate-600 flex items-center justify-center shadow-xl">
                                    <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                </div>
                            </div>

                            {/* Floating data source icons */}
                            <div className="absolute top-4 left-1/4 w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                                <span>SF</span>
                            </div>
                            <div className="absolute top-8 right-1/4 w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                                <span>DB</span>
                            </div>
                            <div className="absolute bottom-8 left-1/3 w-10 h-10 rounded-xl bg-yellow-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                                <span>BQ</span>
                            </div>
                            <div className="absolute bottom-4 right-1/3 w-10 h-10 rounded-xl bg-red-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                                <span>RS</span>
                            </div>

                            {/* Small floating squares */}
                            <div className="absolute top-1/4 left-16 w-3 h-3 rounded bg-blue-400" />
                            <div className="absolute top-1/3 right-20 w-3 h-3 rounded bg-emerald-400" />
                            <div className="absolute bottom-1/3 left-24 w-2 h-2 rounded bg-yellow-400" />
                            <div className="absolute bottom-1/4 right-16 w-3 h-3 rounded bg-cyan-400" />
                            <div className="absolute top-1/2 left-12 w-2 h-2 rounded bg-pink-400" />
                            <div className="absolute top-1/2 right-12 w-2 h-2 rounded bg-purple-400" />

                            {/* Connection lines */}
                            <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                                <line x1="25%" y1="20%" x2="50%" y2="50%" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="1" />
                                <line x1="75%" y1="25%" x2="50%" y2="50%" stroke="rgba(249, 115, 22, 0.3)" strokeWidth="1" />
                                <line x1="33%" y1="75%" x2="50%" y2="50%" stroke="rgba(234, 179, 8, 0.3)" strokeWidth="1" />
                                <line x1="67%" y1="80%" x2="50%" y2="50%" stroke="rgba(239, 68, 68, 0.3)" strokeWidth="1" />
                            </svg>
                        </div>

                        {/* Floating insight card */}
                        <div className="absolute left-8 top-1/2 -translate-y-1/2 max-w-xs bg-slate-700/90 rounded-xl p-4 border border-slate-600 shadow-xl hidden lg:block">
                            <p className="text-sm text-white leading-relaxed">
                                "Compare how Snowflake costs changed since last week — Vidura detected a 35% spike in compute."
                            </p>
                            <div className="flex items-center gap-2 mt-3 text-xs text-slate-400">
                                <span className="px-2 py-1 bg-slate-600 rounded">+ Add context</span>
                                <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded">Snowflake Analysis</span>
                            </div>
                        </div>

                        {/* Right side integration icons */}
                        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden lg:flex gap-3">
                            <div className="w-12 h-12 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center">
                                <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                                </svg>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Feature Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div>
                        <h4 className="text-white font-semibold mb-2">Connect all your data sources</h4>
                        <p className="text-sm text-slate-400">
                            Ingest from Snowflake, Databricks, BigQuery, and more in one unified repository.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-2">Get smarter insights every day</h4>
                        <p className="text-sm text-slate-400">
                            Identify underlying trends and adjust your optimization strategy accordingly.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-2">Sync to Slack, Jira & more</h4>
                        <p className="text-sm text-slate-400">
                            Make Vidura smarter with integrations to your existing systems and pipelines.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
