export default function ProblemSection() {
    const wordCloud = [
        "Market Environment", "Unit Economics", "Risk Analysis",
        "Liquidify & Funding", "Market Environment", "Cost Attribution",
        "Financials", "Capitalization", "Market Efficiency",
        "Budget Adherence", "Query Performance", "Storage Optimization",
        "Product Viability", "Management", "Resource Usage",
        "Business Model", "Product Viability", "Compute Costs"
    ];

    const features = [
        {
            title: "See beyond surface metrics",
            description: "Generate consistent unit economics and financial metrics based on your chosen definitions."
        },
        {
            title: "Automate cost extraction",
            description: "Vidura extracts key metrics from your data warehouse with strict data quality controls."
        },
        {
            title: "Validate recommendations",
            description: "Stress-test cost estimates and compare against industry benchmarks automatically."
        },
    ];

    return (
        <section className="section bg-slate-50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <div>
                        <span className="inline-block px-3 py-1 rounded border border-slate-300 text-slate-600 text-xs font-semibold uppercase tracking-wider mb-6 font-[playfair_display]">
                            CATCH SIGNALS
                        </span>
                        <h2 className="text-3xl sm:text-4xl font-[inter] font-normal leading-tight mb-6">
                            Make cloud cost analysis
                            <br />
                            more comprehensive
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed mb-12">
                            See beyond topline metrics with instant deep dives into compute efficiency,
                            query performance, storage utilization, and cost attribution.
                        </p>

                        {/* Feature Grid */}
                        <div className="grid md:grid-cols-3 gap-6">
                            {features.map((feature) => (
                                <div key={feature.title}>
                                    <h4 className="font-semibold text-slate-900 mb-2">{feature.title}</h4>
                                    <p className="text-sm text-slate-600">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right - Word Cloud Visual */}
                    <div className="relative h-80 lg:h-96 flex items-center justify-end overflow-hidden">
                        <div className="relative w-full max-w-md">
                            {/* Faded word cloud effect */}
                            <div className="space-y-3">
                                {[0, 1, 2, 3, 4, 5].map((row) => (
                                    <div key={row} className="flex flex-wrap gap-x-4 justify-end">
                                        {wordCloud.slice(row * 3, row * 3 + 3).map((word, i) => (
                                            <span
                                                key={i}
                                                className="text-slate-300 whitespace-nowrap"
                                                style={{
                                                    fontSize: `${14 + Math.random() * 8}px`,
                                                    opacity: 0.3 + Math.random() * 0.4
                                                }}
                                            >
                                                {word}
                                            </span>
                                        ))}
                                    </div>
                                ))}
                            </div>
                            {/* Gradient overlay */}
                            <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-transparent to-transparent" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
