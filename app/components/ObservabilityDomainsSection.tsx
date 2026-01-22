import Link from "next/link";

export default function ObservabilityDomainsSection() {
    const dataFlowSources = [
        { name: "Snowflake", color: "bg-blue-500" },
        { name: "Databricks", color: "bg-orange-500" },
        { name: "BigQuery", color: "bg-yellow-500" },
        { name: "Redshift", color: "bg-red-500" },
        { name: "AWS", color: "bg-amber-500" },
        { name: "GCP", color: "bg-blue-400" },
    ];

    return (
        <section className="py-24 bg-white">
            {/* Header Section */}
            {/* <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center mb-16">
                <span className="inline-block px-4 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold uppercase tracking-wider mb-4 font-[playfair_display]">
                    DATA INGESTION
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[inter] font-normal leading-tight mb-4">
                    Easily gather data
                    <br />
                    <span className="text-slate-400">from all your cloud sources</span>
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
                    Let your data warehouse report in the format that suits them.
                    Vidura will standardize the input into one central repository.
                </p>
                <Link href="#contact" className="btn-primary">
                    Talk to us
                </Link>
            </div> */}

            {/* Data Flow Visualization */}
            {/* <div className="bg-neutral-900 py-28">
                <div className="max-w-4xl mx-auto px-6 lg:px-8">
                    <div className="flex justify-center items-start gap-8 mb-8">
                        {dataFlowSources.map((source, index) => (
                            <div key={source.name} className="flex flex-col items-center">
                                <div className={`w-10 h-10 rounded-xl ${source.color} flex items-center justify-center text-white text-xs font-bold shadow-lg`}>
                                    {source.name.substring(0, 2).toUpperCase()}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="flex justify-center">
                        <svg width="400" height="120" viewBox="0 0 400 120" className="overflow-visible">
                            {dataFlowSources.map((_, index) => {
                                const startX = 30 + (index * 60);
                                const endX = 200;
                                const isBlue = index === 0 || index === 5;
                                return (
                                    <path
                                        key={index}
                                        d={`M${startX},0 Q${startX},60 ${endX},100`}
                                        fill="none"
                                        stroke={isBlue ? "#3b82f6" : "#64748b"}
                                        strokeWidth="1.5"
                                    />
                                );
                            })}
                        </svg>
                    </div>

                    <div className="flex justify-center -mt-4">
                        <div className="w-12 h-12 rounded-xl bg-slate-700 border border-slate-600 flex items-center justify-center shadow-xl">
                            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div> */}

            {/* Two-Column Feature List */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 py24">
                <div className="mb-16">
                    <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 block font-[playfair_display]">
                        UNIFIED DATA MODEL
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-[inter] font-normal leading-tight mb-4">
                        Store everything in one
                        <br />
                        unified data model
                    </h2>
                    <p className="text-lg text-slate-600 max-w-lg">
                        A sophisticated architecture that transforms heterogeneous data sources
                        into a unified, consistent representation across the entire analytical pipeline.
                    </p>
                </div>

                {/* Feature List */}
                <div className="space-y-8 border-t border-slate-200 pt-8">
                    {[
                        {
                            title: "Smart data architecture",
                            description: "Smart data architecture that connects and organizes complex information into one clear structure."
                        },
                        {
                            title: "Data processing pipeline",
                            description: "Data processing pipeline with 100+ steps that ensures consistency from raw input to final insights."
                        },
                        {
                            title: "Standard definitions",
                            description: "Standard definitions for key terms like spend, queries, and performance — no matter where the data comes from."
                        },
                        {
                            title: "Automatic data matching",
                            description: "Automatic data matching and cleaning to make different sources work together seamlessly."
                        },
                        {
                            title: "Full tracking of data",
                            description: "Full tracking of data history so every transformation is transparent and traceable."
                        },
                    ].map((feature) => (
                        <div key={feature.title} className="grid md:grid-cols-2 gap-8 items-start py-4 border-b border-slate-100">
                            <h4 className="font-semibold text-slate-900">{feature.title}</h4>
                            <p className="text-slate-600">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
