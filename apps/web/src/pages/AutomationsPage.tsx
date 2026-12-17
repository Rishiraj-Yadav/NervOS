import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { triggersQuery, useTriggerActions } from "../api/triggerQueries";
import { LoadingState, ErrorState } from "../components/AsyncState";
import { Glyph } from "../components/Glyph";

export function AutomationsPage() {
  const triggers = useQuery(triggersQuery());
  const actions = useTriggerActions();
  if (triggers.isPending) return <LoadingState />;
  if (triggers.isError) return <ErrorState error={triggers.error} onRetry={() => void triggers.refetch()} />;

  return <main className="page-shell">
    <header className="page-header">
      <p className="eyebrow">Execution / Triggers</p>
      <h1>Automations</h1>
      <p>Schedules, webhooks, and events that start agent runs.</p>
    </header>
    <section className="panel page-card">
      <div className="section-heading"><h2>All automations</h2><Link className="button-link" to="/automations/new">Create automation</Link></div>
      {triggers.data.items.length === 0 ? <p className="empty-state">No automations yet.</p> :
        <div className="stack">{triggers.data.items.map(trigger => <article className="list-row" key={trigger.id}>
          <div className="automation-name">
            <div className="tile-icon" aria-hidden="true"><Glyph name="automations" /></div>
            <div><Link className="text-link" to={`/automations/${trigger.id}`}>{trigger.display_name}</Link>
              <p className="muted">{trigger.kind} · Agent {trigger.agent_instance_id}</p></div>
          </div>
          <div className="button-row">
            <span className={trigger.enabled ? "instance-state" : "instance-state disabled"}>{trigger.enabled ? "Enabled" : "Disabled"}</span>
            <button type="button" className="secondary" disabled={actions.toggle.isPending} onClick={() => actions.toggle.mutate({ id: trigger.id, enabled: !trigger.enabled })}>{trigger.enabled ? "Disable" : "Enable"}</button>
          </div>
        </article>)}</div>}
    </section>
  </main>;
}
