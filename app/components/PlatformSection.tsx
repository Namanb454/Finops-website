export default function PlatformSection() {
    const pillars = [
        {
            label: "THE ENGINEERING TRUTH",
            labelColor: "text-emerald-400",
            title: "Core Usage Pillars",
            description: "Granular visibility into every resource consumption point.",
            tags: [
                { icon: "💻", text: "Compute" },
                { icon: "💾", text: "Storage" },
                { icon: "⚡", text: "Performance" },
                { icon: "📊", text: "Usage" },
            ],
            tagStyle: "bg-slate-800 text-slate-300",
            icon: (
                <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
            ),
        },
        {
            label: "THE FINANCIAL CONTROL",
            labelColor: "text-cyan-400",
            title: "Core FinOps Pillars",
            description: "Guardrails to ensure you never overspend again.",
            tags: [
                { icon: "💰", text: "Budget" },
                { icon: "📈", text: "Burn Rate" },
                { icon: "🔮", text: "Forecast" },
            ],
            tagStyle: "bg-cyan-900/30 text-cyan-300",
            icon: (
                <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
            ),
        },
        {
            label: "THE AI ADVANTAGE",
            labelColor: "text-yellow-400",
            title: "Value Added Intelligence",
            description: "Automated recommendations to reduce unit costs.",
            tags: [
                { icon: "⚡", text: "Anomaly Detection" },
                { icon: "📊", text: "Unit Economics" },
                { icon: "✨", text: "Optimization" },
            ],
            tagStyle: "bg-yellow-900/30 text-yellow-300",
            icon: (
                <svg className="w-6 h-6 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
        },
        {
            label: "THE EXECUTION LAYER",
            labelColor: "text-pink-400",
            title: "Governance & Control",
            description: "Enforce policies and automate chargebacks.",
            tags: [
                { icon: "🔄", text: "Showback" },
                { icon: "🛡️", text: "Policies" },
                { icon: "🔧", text: "Remediation" },
            ],
            tagStyle: "bg-pink-900/30 text-pink-300",
            icon: (
                <svg className="w-6 h-6 text-pink-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
        },
    ];

    return (
        <section className="py-24 bg-neutral-900">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4 block">
                        THE QUPER PLATFORM
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-white leading-tight mb-6">
                        Bridging the gap between
                        <br />
                        <span className="text-emerald-400">Engineering Reality</span>
                        {" "}&{" "}
                        <span className="text-cyan-400">Financial Control</span>
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        Stop treating Cloud and Finance as separate silos. We unify Core Usage metrics with FinOps
                        governance in one intelligent layer.
                    </p>
                </div>

                {/* Pillars Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                    {pillars.map((pillar) => (
                        <div
                            key={pillar.title}
                            className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/70 transition-all duration-300"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <span className={`text-xs font-semibold uppercase tracking-wider ${pillar.labelColor}`}>
                                        {pillar.label}
                                    </span>
                                    <h3 className="text-xl font-semibold text-white mt-2">{pillar.title}</h3>
                                </div>
                                <div className="p-2 bg-slate-700/50 rounded-lg">
                                    {pillar.icon}
                                </div>
                            </div>
                            <p className="text-slate-400 text-sm mb-6">{pillar.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {pillar.tags.map((tag) => (
                                    <span
                                        key={tag.text}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium ${pillar.tagStyle}`}
                                    >
                                        <span>{tag.icon}</span>
                                        {tag.text}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
