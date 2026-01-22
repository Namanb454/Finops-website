import Link from "next/link";

export default function WorkflowSection() {
    const steps = [
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4" />
                </svg>
            ),
            iconBg: "bg-blue-600",
            title: "Ingest & Observe",
            description: "Connect your cloud data warehouse. Ingest metadata, query logs, and job metrics from Databricks, Snowflake, BigQuery, and more.",
            tags: [
                { label: "Databricks", style: "bg-slate-700" },
                { label: "Snowflake", style: "bg-slate-700" },
                { label: "BigQuery", style: "bg-slate-700" },
            ],
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
            ),
            iconBg: "bg-pink-600",
            title: "Analyze & Detect",
            description: "Run deep analytics to profile costs, usage, and anomalies. Quper AI detects drift, idle resources, and spikes in real time.",
            tags: [
                { label: "Cost Analyzer", style: "bg-slate-700" },
                { label: "Drift AI", style: "bg-pink-600" },
            ],
        },
        {
            icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
            ),
            iconBg: "bg-yellow-600",
            title: "Alert & Fix",
            description: "Trigger actionable alerts with root-cause & automated fixes. Route to Slack, Jira, or PagerDuty. Quper can rightsize resources instantly.",
            tags: [
                { label: "Slack", style: "bg-slate-700" },
                { label: "Jira", style: "bg-slate-700" },
            ],
        },
    ];

    const workflowNodes = [
        { label: "Sources", color: "bg-blue-600" },
        { label: "Ingest", color: "bg-blue-600" },
        { label: "Analyze", color: "bg-emerald-500" },
        { label: "Alert", color: "bg-slate-600" },
        { label: "Optimized", color: "bg-emerald-500", isEnd: true },
    ];

    return (
        <section className="py-24 bg-neutral-900">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Content */}
                    <div>
                        <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4 block">
                            WORKFLOW ARCHITECTURE
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white leading-tight mb-12">
                            How Quper Automates
                            <br />
                            <span className="text-emerald-400">FinOps</span>
                        </h2>

                        {/* Steps */}
                        <div className="space-y-8">
                            {steps.map((step, index) => (
                                <div key={step.title} className="flex gap-4">
                                    <div className={`w-10 h-10 rounded-lg ${step.iconBg} flex items-center justify-center text-white shrink-0`}>
                                        {step.icon}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                                        <p className="text-sm text-slate-400 mb-3">{step.description}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {step.tags.map((tag) => (
                                                <span
                                                    key={tag.label}
                                                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white ${tag.style}`}
                                                >
                                                    {tag.label}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right - Workflow Diagram */}
                    <div className="relative">
                        <div className="bg-slate-800/50 rounded-2xl border border-slate-700/50 p-8">
                            {/* Workflow Pipeline */}
                            <div className="flex items-center justify-between">
                                {workflowNodes.map((node, index) => (
                                    <div key={node.label} className="flex items-center">
                                        {/* Node */}
                                        <div className="flex flex-col items-center gap-2">
                                            <div className={`w-12 h-12 rounded-xl ${node.color} flex items-center justify-center shadow-lg`}>
                                                {node.isEnd ? (
                                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                    </svg>
                                                ) : (
                                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2 3 4 8 4s8-2 8-4V7M4 7c0 2 3 4 8 4s8-2 8-4M4 7c0-2 3-4 8-4s8 2 8 4" />
                                                    </svg>
                                                )}
                                            </div>
                                            <span className="text-xs text-slate-400">{node.label}</span>
                                        </div>
                                        {/* Connector */}
                                        {index < workflowNodes.length - 1 && (
                                            <div className="w-8 h-0.5 bg-gradient-to-r from-slate-600 to-slate-700 mx-2" />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Decorative Elements */}
                            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl" />
                            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
