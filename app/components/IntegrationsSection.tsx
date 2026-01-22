export default function IntegrationsSection() {
    const integrations = [
        "BigQuery",
        "Redshift",
        "Slack",
        "Jira",
        "MS Teams",
        "Okta",
        "Databricks",
        "Snowflake",
        "AWS",
        "GCP",
    ];

    return (
        <section className="py-12 bg-slate-800 border-y border-slate-700/50">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Label */}
                    <div className="text-center md:text-left shrink-0">
                        <h3 className="text-white font-semibold">Seamless Integrations</h3>
                        <p className="text-sm text-slate-500 uppercase tracking-wider">Works with your stack</p>
                    </div>

                    {/* Integration Icons */}
                    <div className="flex flex-wrap justify-center md:justify-end items-center gap-6 md:gap-8">
                        {integrations.map((name) => (
                            <div
                                key={name}
                                className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
                            >
                                <div className="w-2 h-2 rounded-full bg-slate-600" />
                                <span className="text-sm font-medium">{name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
