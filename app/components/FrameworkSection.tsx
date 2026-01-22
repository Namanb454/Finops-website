export default function FrameworkSection() {
    const features = [
        {
            icon: (
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
            ),
            title: "Spend Intelligence",
            description: "See exactly where every dollar goes across AWS, Snowflake, and Databricks.",
            active: false,
        },
        {
            icon: (
                <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            ),
            title: "Usage Economics",
            description: "Map cloud spend to business metrics. Are you paying more for the same traffic?",
            active: true,
        },
        {
            icon: (
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                </svg>
            ),
            title: "Allocation Readiness",
            description: "Fix untagged resources automatically. Assign every cent to a team or product.",
            active: false,
        },
        {
            icon: (
                <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: "Cost Signals",
            description: "Catch budget spikes instantly. Get alerted before the invoice arrives.",
            active: false,
        },
    ];

    const breakdown = [
        { name: "Snowflake Credits", value: "9,840", change: "+3%", changeType: "up" },
        { name: "Databricks DBUs", value: "6,210", change: "-5%", changeType: "down" },
        { name: "Redshift CPU hrs", value: "1,980", change: "+2%", changeType: "up" },
    ];

    return (
        <section className="py-24 bg-neutral-900">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4 block">
                        THE QUPER FRAMEWORK
                    </span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-white leading-tight mb-4">
                        Complete Financial
                        <br />
                        <span className="text-emerald-400">Observability & Control</span>
                    </h2>
                    <p className="text-lg text-slate-400 max-w-2xl mx-auto">
                        A single system to track spend, measure unit economics, fix allocation gaps, and detect
                        anomalies — across your entire data stack.
                    </p>
                </div>

                {/* Content Grid */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Features List */}
                    <div className="space-y-1">
                        {features.map((feature) => (
                            <div
                                key={feature.title}
                                className={`flex items-start gap-4 p-4 rounded-xl transition-all ${feature.active
                                    ? "bg-slate-800/70 border border-cyan-500/30"
                                    : "hover:bg-slate-800/30"
                                    }`}
                            >
                                <div className={`p-2 rounded-lg ${feature.active ? "bg-cyan-900/30" : "bg-slate-800"}`}>
                                    {feature.icon}
                                </div>
                                <div>
                                    <h3 className={`font-semibold mb-1 ${feature.active ? "text-white" : "text-slate-300"}`}>
                                        {feature.title}
                                    </h3>
                                    <p className="text-sm text-slate-400">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Right - Dashboard Mockup */}
                    <div className="relative">
                        <div className="bg-slate-800 rounded-2xl border border-slate-700/50 overflow-hidden shadow-2xl">
                            {/* Browser Bar */}
                            <div className="flex items-center justify-between px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                </div>
                                <span className="text-xs text-slate-500">dashboard.quper.io</span>
                            </div>

                            {/* Dashboard Content */}
                            <div className="p-6">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-6">
                                    <div>
                                        <h4 className="text-white font-semibold">Unit Economics</h4>
                                        <p className="text-xs text-slate-500">Cost per 1k queries vs throughput</p>
                                    </div>
                                    <div className="flex gap-6">
                                        <div className="text-right">
                                            <p className="text-xs text-slate-500">COST / 1K QUERIES</p>
                                            <p className="text-2xl font-bold text-emerald-400">$3.84</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-slate-500">THROUGHPUT</p>
                                            <p className="text-2xl font-bold text-white">28.6k/hr</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    {/* Chart */}
                                    <div>
                                        <div className="flex items-center justify-between mb-4">
                                            <h5 className="text-sm font-medium text-white">Efficiency Trend</h5>
                                            <div className="flex items-center gap-2 text-xs">
                                                <span className="text-slate-500">p95</span>
                                                <span className="text-emerald-400">Throughput ↑</span>
                                            </div>
                                        </div>
                                        <svg className="w-full h-32" viewBox="0 0 200 80" preserveAspectRatio="none">
                                            {/* Cost line (going down = good) */}
                                            <path
                                                d="M0,20 Q40,25 80,35 T160,60 T200,70"
                                                fill="none"
                                                stroke="#3b82f6"
                                                strokeWidth="2"
                                            />
                                            {/* Throughput line (going up = good) */}
                                            <path
                                                d="M0,70 Q40,60 80,45 T160,25 T200,15"
                                                fill="none"
                                                stroke="#10b981"
                                                strokeWidth="2"
                                            />
                                        </svg>
                                    </div>

                                    {/* Breakdown */}
                                    <div>
                                        <h5 className="text-sm font-medium text-white mb-4">Breakdown</h5>
                                        <div className="space-y-3">
                                            {breakdown.map((item) => (
                                                <div key={item.name} className="flex items-center justify-between">
                                                    <div className="flex items-center gap-2">
                                                        <div className={`w-1 h-8 rounded-full ${item.name.includes("Snowflake") ? "bg-blue-500" :
                                                            item.name.includes("Databricks") ? "bg-orange-500" : "bg-red-500"
                                                            }`} />
                                                        <div>
                                                            <p className="text-xs text-slate-400">{item.name}</p>
                                                        </div>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-sm font-semibold text-white">{item.value}</p>
                                                        <p className={`text-xs ${item.changeType === "up" ? "text-emerald-400" : "text-red-400"}`}>
                                                            {item.change} WoW
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
