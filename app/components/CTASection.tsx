import Link from "next/link";

export default function CTASection() {
    return (
        <section className="section bg-neutral-900 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-transparent to-purple-600" />
            </div>

            <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-[inter] font-normal text-white leading-tight mb-6">
                    Ready to optimize your
                    <br />
                    <span className="text-blue-400">cloud spending?</span>
                </h2>
                <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-8">
                    Join the data teams using Quper to automate their FinOps operations,
                    reduce cloud costs by up to 40%, and gain complete visibility into their data stack spend.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link href="#contact" className="btn-primary text-base px-8 py-4">
                        Start Free Trial
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                    </Link>
                    <Link
                        href="#demo"
                        className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-medium text-white border border-white/20 rounded-full hover:bg-white/10 transition-colors"
                    >
                        Book a Demo
                    </Link>
                </div>

                {/* Trust Indicators */}
                <div className="mt-16 pt-8 border-t border-white/10">
                    <p className="text-sm text-slate-400 mb-6">Seamless integrations with your data stack</p>
                    <div className="flex flex-wrap justify-center items-center gap-8 opacity-50">
                        {["BigQuery", "Redshift", "Snowflake", "Databricks", "Slack", "Jira"].map((badge) => (
                            <div
                                key={badge}
                                className="text-white text-sm font-medium tracking-wide"
                            >
                                {badge}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
