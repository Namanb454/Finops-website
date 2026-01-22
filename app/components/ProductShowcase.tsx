import Link from "next/link";

export default function ProductShowcase() {
    return (
        <section id="product" className="section bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left Content */}
                    <div className="lg:sticky lg:top-32">
                        <span className="label-chip mb-6 font-[playfair_display]">Complete Financial Observability</span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[inter] font-normal leading-tight mb-6">
                            Spend Intelligence
                            <br />
                            <span className="text-slate-400">Automated</span>
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-md">
                            See exactly where every dollar goes across AWS, Snowflake, and Databricks.
                            A single system to track spend, measure unit economics, and detect
                            anomalies — across your entire data stack.
                        </p>
                        <Link href="#contact" className="btn-primary">
                            Talk to us
                        </Link>
                    </div>

                    {/* Right - Dashboard Mockup */}
                    <div className="relative">
                        {/* Device Frame */}
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-slate-800 to-slate-900">
                            {/* Browser Bar */}
                            <div className="flex items-center gap-2 px-4 py-3 bg-slate-800/80 border-b border-slate-700/50">
                                <div className="flex gap-1.5">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                                </div>
                            </div>

                            {/* Dashboard Content */}
                            <div className="p-6 min-h-[400px]">
                                {/* Sidebar */}
                                <div className="flex gap-6">
                                    <div className="w-48 space-y-4">
                                        <div className="flex items-center gap-3 text-slate-300 text-sm">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                            </svg>
                                            Data Sources
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-300 text-sm">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                            </svg>
                                            Unit Economics
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-300 text-sm">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                            </svg>
                                            Forecasting Studio
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-300 text-sm">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7" />
                                            </svg>
                                            Cost Dashboards
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-300 text-sm">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                            </svg>
                                            Cost Chat
                                        </div>

                                        <div className="pt-8 border-t border-slate-700/50 mt-8">
                                            <div className="text-xs text-slate-500 mb-2">Upgrade plan</div>
                                            <div className="flex items-center gap-2">
                                                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-medium">
                                                    N
                                                </div>
                                                <span className="text-slate-300 text-sm">Name Namesson</span>
                                                <svg className="w-4 h-4 text-slate-500 ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Chart Area */}
                                    <div className="flex-1">
                                        {/* Y-axis labels */}
                                        <div className="flex items-start h-full">
                                            <div className="flex flex-col justify-between h-48 text-xs text-slate-500 pr-4">
                                                <span>$40M</span>
                                                <span>$30M</span>
                                                <span>$20M</span>
                                                <span>$10M</span>
                                                <span>$0</span>
                                            </div>

                                            {/* Chart */}
                                            <div className="flex-1 relative h-48">
                                                {/* Grid lines */}
                                                <div className="absolute inset-0 flex flex-col justify-between">
                                                    {[...Array(5)].map((_, i) => (
                                                        <div key={i} className="border-t border-slate-700/30 w-full" />
                                                    ))}
                                                </div>

                                                {/* Area Chart SVG */}
                                                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                                                    <defs>
                                                        <linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1">
                                                            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                                                            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                                                        </linearGradient>
                                                    </defs>
                                                    <path
                                                        d="M0,180 Q50,170 100,160 T200,140 T300,100 T400,60 T500,40 L500,200 L0,200 Z"
                                                        fill="url(#areaGradient)"
                                                    />
                                                    <path
                                                        d="M0,180 Q50,170 100,160 T200,140 T300,100 T400,60 T500,40"
                                                        fill="none"
                                                        stroke="#3b82f6"
                                                        strokeWidth="2"
                                                    />
                                                    <path
                                                        d="M0,185 Q50,180 100,175 T200,165 T300,150 T400,130 T500,120"
                                                        fill="none"
                                                        stroke="#94a3b8"
                                                        strokeWidth="1.5"
                                                        strokeDasharray="4,4"
                                                    />
                                                </svg>
                                            </div>
                                        </div>

                                        {/* X-axis labels */}
                                        <div className="flex justify-between text-xs text-slate-500 mt-2 pl-12">
                                            <span>Nov</span>
                                            <span>Dec</span>
                                            <span>Jan</span>
                                            <span>Feb</span>
                                            <span>Mar</span>
                                            <span>Apr</span>
                                            <span>May</span>
                                            <span>Jun</span>
                                            <span>Jul</span>
                                            <span>Aug</span>
                                            <span>Sep</span>
                                            <span>Oct</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Decorative Element - Wooden desk reflection */}
                        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[120%] h-16 bg-gradient-to-b from-amber-800/20 to-transparent rounded-b-full blur-sm" />
                    </div>
                </div>
            </div>
        </section>
    );
}
