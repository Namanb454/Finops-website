import Link from "next/link";

interface KPICardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    children?: React.ReactNode;
}

function KPICard({ icon, title, description, children }: KPICardProps) {
    return (
        <div className="card p-6 h-full flex flex-col">
            <div className="mb-4 text-blue-600">{icon}</div>
            {children && <div className="mb-4 flex-1">{children}</div>}
            <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{description}</p>
        </div>
    );
}

export default function KPISection() {
    return (
        <section id="features" className="section bg-slate-50 grid-pattern">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="label-chip mb-4 font-[playfair_display]">Cost Monitoring</span>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[inter] font-normal leading-tight mb-4">
                        Track cloud spend in real time
                        <br />
                        across your entire data stack
                    </h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                        Connected data tracks early cost spikes, anomalies, and optimization opportunities
                        while automating manual monitoring so teams can focus on building.
                    </p>
                    <Link href="#contact" className="btn-primary">
                        Talk to us
                    </Link>
                </div>

                {/* KPI Cards Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                    {/* Card 1 - Cost Spike Alert */}
                    <KPICard
                        icon={
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                                <span className="text-xs font-medium text-slate-700">Snowflake Spike Alert</span>
                            </div>
                        }
                        title="Catch budget spikes instantly"
                        description="Get alerted before the invoice arrives. Real-time monitoring detects anomalies the moment they occur."
                    >
                        <div className="bg-white rounded-lg p-4 border border-slate-200">
                            <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                                Over the past week, Snowflake credits consumption spiked 40%
                                due to unoptimized queries in the analytics pipeline.
                                Immediate action recommended to prevent budget overrun.
                            </p>
                            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                                <span>+ Assign to team</span>
                            </div>
                            <div className="space-y-2">
                                {["Data Engineering", "Platform Team", "Finance Ops"].map((name) => (
                                    <div key={name} className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-xs font-medium">
                                            {name[0]}
                                        </div>
                                        <span className="text-xs text-slate-700">{name}</span>
                                        <div className="w-2 h-2 rounded-full bg-blue-500 ml-auto" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </KPICard>

                    {/* Card 2 - Chart */}
                    <KPICard
                        icon={
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                <span className="text-xs font-medium text-slate-700">Unit Economics</span>
                            </div>
                        }
                        title="Act on cost anomalies early"
                        description="Real-time forecasting detects early warning signs when costs trend upward unexpectedly."
                    >
                        <div className="bg-neutral-900 rounded-lg p-4 text-white">
                            <div className="text-xs text-slate-400 mb-2">
                                Cost Alert: Databricks DBU usage +35% vs forecast.
                                Idle cluster detected in production environment.
                                <span className="bg-blue-600 text-white px-1 rounded text-[10px]">AI</span>
                            </div>
                            <div className="text-xs text-slate-400 mb-2">Cost per 1K queries</div>
                            <div className="flex items-center gap-3 mb-2">
                                <div className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                    <span className="text-[10px] text-slate-400">Budget</span>
                                </div>
                                <div className="flex items-center gap-1">
                                    <div className="w-2 h-2 rounded-full bg-slate-400" />
                                    <span className="text-[10px] text-slate-400">Actuals</span>
                                </div>
                            </div>
                            {/* Mini Chart */}
                            <svg className="w-full h-16" viewBox="0 0 200 60" preserveAspectRatio="none">
                                <path
                                    d="M0,50 L30,45 L60,40 L90,35 L120,25 L150,20 L180,15 L200,10"
                                    fill="none"
                                    stroke="#3b82f6"
                                    strokeWidth="2"
                                />
                                <path
                                    d="M0,55 L30,50 L60,48 L90,45 L120,40 L150,38 L180,35 L200,30"
                                    fill="none"
                                    stroke="#64748b"
                                    strokeWidth="1.5"
                                    strokeDasharray="3,3"
                                />
                            </svg>
                        </div>
                    </KPICard>

                    {/* Card 3 - Resource Breakdown Table */}
                    <KPICard
                        icon={<span className="text-xs font-medium text-slate-700">Cost Breakdown</span>}
                        title="Resource-level visibility"
                        description="Track spend by service, team, or project. See exactly where every dollar goes at a glance."
                    >
                        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
                            <table className="w-full text-xs">
                                <thead className="bg-slate-50 border-b border-slate-200">
                                    <tr>
                                        <th className="text-left p-2 font-medium text-slate-500">Resource</th>
                                        <th className="text-right p-2 font-medium text-slate-500">Monthly Spend</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { name: "Snowflake Credits", amount: "$9,840", trend: "up" },
                                        { name: "Databricks DBUs", amount: "$6,210", trend: "down" },
                                        { name: "Redshift CPU hrs", amount: "$1,980", trend: "up" },
                                        { name: "BigQuery Slots", amount: "$3,450", trend: "up" },
                                    ].map((item) => (
                                        <tr key={item.name} className="border-b border-slate-100 last:border-0">
                                            <td className="p-2 flex items-center gap-2">
                                                <div className="w-5 h-5 rounded bg-slate-200" />
                                                {item.name}
                                            </td>
                                            <td className="p-2 text-right flex items-center justify-end gap-1">
                                                <svg
                                                    className={`w-3 h-3 ${item.trend === "up" ? "text-red-500" : "text-green-500"}`}
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d={item.trend === "up" ? "M5 10l7-7m0 0l7 7m-7-7v18" : "M19 14l-7 7m0 0l-7-7m7 7V3"}
                                                    />
                                                </svg>
                                                {item.amount}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </KPICard>
                </div>
            </div>
        </section>
    );
}
