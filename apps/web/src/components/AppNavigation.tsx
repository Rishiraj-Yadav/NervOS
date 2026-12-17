import { Link, useLocation } from "react-router-dom";
import { Glyph, type GlyphName } from "./Glyph";

type Destination = [string, string, GlyphName];
const groups: { name: string; links: Destination[] }[] = [
  { name: "Workspace", links: [["/", "Dashboard", "overview"], ["/agents", "Agents", "agents"], ["/conversations", "Conversations", "conversations"], ["/memories", "Memory", "memory"]] },
  { name: "Execution", links: [["/workflows", "Workflows", "workflows"], ["/automations", "Automations", "automations"], ["/runtime", "Runtime health", "runtime"]] },
  { name: "Management", links: [["/marketplace", "Marketplace", "marketplace"], ["/packages", "Packages", "packages"], ["/connections", "Connections", "connections"], ["/security", "Security", "security"]] },
];

export function AppNavigation({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  return <nav aria-label="Main navigation" className="studio-nav">
    {groups.map(group => <div key={group.name}><p>{group.name}</p>
      {group.links.map(([path, label, icon]) => {
        const exact = pathname === path || (path === "/" && pathname === "/dashboard");
        const parent = path !== "/" && pathname.startsWith(path + "/") || (path === "/workflows" && pathname.startsWith("/runs/"));
        return <Link key={path} to={path} onClick={onNavigate} className={exact || parent ? "current" : undefined} aria-current={exact ? "page" : parent ? "location" : undefined} aria-label={`Navigate to ${label.toLowerCase()}`}><Glyph name={icon} />{path === "/" ? "Overview" : label}</Link>;
      })}
    </div>)}
  </nav>;
}
