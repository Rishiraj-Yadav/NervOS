import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getRuntimeHealth, integrationKey } from "../api/runtimeIntegration";
import { Glyph, type GlyphName } from "../components/Glyph";

const destinations: { label: string; description: string; action: string; path: string; icon: GlyphName }[] = [
  { label: "Create a Chat agent", description: "Configure an agent and send its first prompt to the durable queue.", action: "Open agents", path: "/agents", icon: "agents" },
  { label: "Conversations", description: "Pick up a thread or start a new conversation with an agent.", action: "Open conversations", path: "/conversations", icon: "conversations" },
  { label: "Marketplace", description: "Explore public packages and review a release before installing.", action: "Browse Marketplace", path: "/marketplace", icon: "marketplace" },
  { label: "Packages", description: "Inspect the versions and signatures installed on your server.", action: "Open packages", path: "/packages", icon: "packages" },
  { label: "Scoped Memory", description: "Review the facts saved for you and your agents.", action: "Open memory", path: "/memories", icon: "memory" },
];
export function DashboardPage() {
  const health = useQuery({ queryKey: [...integrationKey, "health"], queryFn: getRuntimeHealth, staleTime: 5000, retry: false });
  return <main className="page-shell overview">
    <header className="overview-hero"><div><p className="eyebrow">Workspace / Overview</p><h1>NervOS is ready.</h1><p>Your self-hosted control room for agents, conversations and durable work.</p></div>
      <div className="signal-art" aria-hidden="true"><i /><b /><span /></div>
    </header>
    <section aria-labelledby="runtime-overview"><div className="section-heading"><h2 id="runtime-overview">Runtime snapshot</h2><Link className="text-link" to="/runtime">Runtime health <Glyph name="arrow" /></Link></div>
    {health.data ? <div className="metrics-grid">{[["Worker", health.data.execution_available ? "Observed" : "Not observed"], ["Queued", health.data.owner_jobs.queued ?? 0], ["Running", health.data.owner_jobs.running ?? 0], ["Retry wait", health.data.owner_jobs.retry_wait ?? 0]].map(([label, value]) => <div key={label} className="metric-card"><span>{label}</span><strong>{value}</strong></div>)}</div> : <p className="snapshot-note">{health.isPending ? "Loading your runtime snapshot…" : "Runtime snapshot unavailable. Open Runtime health to check again."}</p>}
    </section>
    <section aria-label="Workspace destinations"><h2>Explore your workspace</h2><div className="destination-grid">{destinations.map(item => <article className="panel destination" key={item.path}><div className="tile-icon"><Glyph name={item.icon} /></div><h3>{item.label}</h3><p>{item.description}</p><Link className="text-link" to={item.path}>{item.action} <Glyph name="arrow" /></Link></article>)}</div></section>
  </main>;
}
