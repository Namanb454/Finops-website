export default function AgentMonitoring() {
    return (
        <section className="section bg-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-start">
                    {/* Left Content */}
                    <div>
                        <span className="label-chip mb-6 font-[playfair_display]">Workflow Architecture</span>
                        <h2 className="text-3xl sm:text-4xl font-[inter] font-normal leading-tight mb-6">
                            How Quper Automates FinOps
                        </h2>
                        <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-lg">
                            Connect your cloud data warehouse. Ingest metadata, query logs, and job metrics
                            from Databricks, Snowflake, BigQuery, and more. Run deep analytics to profile
                            costs, usage, and anomalies — then trigger actionable alerts with automated fixes.
                        </p>

                        {/* Feature List */}
                        <div className="grid sm:grid-cols-3 gap-6">
                            <div>
                                <h4 className="font-semibold text-slate-900 mb-2">Ingest & Observe</h4>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    Connect to Databricks, Snowflake, BigQuery. Ingest metadata, query logs, and job metrics automatically.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900 mb-2">Analyze & Detect</h4>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    Quper AI detects drift, idle resources, and spend spikes in real time.
                                </p>
                            </div>
                            <div>
                                <h4 className="font-semibold text-slate-900 mb-2">Alert & Fix</h4>
                                <p className="text-sm text-slate-600 leading-relaxed">
                                    Trigger alerts to Slack, Jira, or PagerDuty. Quper can rightsize resources instantly.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right - Grid with Cards */}
                    <div className="grid-pattern rounded-2xl p-8 relative overflow-hidden border border-slate-200">
                        {/* Floating notification */}
                        <div className="absolute top-8 right-8 flex items-center gap-2 bg-neutral-900 text-white px-4 py-2 rounded-full text-sm shadow-lg">
                            <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                            Cost anomaly detected
                        </div>

                        {/* Analysis Card */}
                        <div className="mt-16 bg-white rounded-lg shadow-lg border border-slate-200 p-6 max-w-sm ml-auto">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-2 h-2 rounded-full bg-blue-500" />
                                <span className="text-sm font-medium text-slate-900">Optimization Recommendation</span>
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                Detected 3 idle Databricks clusters running for 72+ hours
                                without any active queries. Estimated monthly waste: $2,400.
                            </p>
                            <p className="text-sm text-slate-600 leading-relaxed mb-4">
                                Recommendation: Enable auto-termination policy with 30-minute
                                idle timeout. This could reduce monthly spend by 15%.
                            </p>
                            <p className="text-sm text-slate-600 leading-relaxed">
                                Similar patterns detected in Snowflake warehouses.
                                Combined optimization opportunity: $4,800/month savings...
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
