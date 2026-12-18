import { useEffect, useRef, useState, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useLogout } from "../api/queries";
import type { User } from "../api/types";
import { AppNavigation } from "./AppNavigation";
import { InlineError } from "./AsyncState";
import { Brand } from "./Brand";
import { Glyph } from "./Glyph";

export function ControlRoom({ user, children }: { user: User; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const logout = useLogout();
  const navigate = useNavigate();

  useEffect(() => {
    if (!expanded) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") { setExpanded(false); toggle.current?.focus(); }
    }
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [expanded]);

  return <div className="studio">
    <a className="skip-content" href="#studio-content">Skip to content</a>
    <header className="studio-bar">
      <button ref={toggle} className="nav-toggle secondary" type="button" aria-expanded={expanded} aria-controls="studio-sidebar" aria-label="Workspace navigation" onClick={() => setExpanded(!expanded)}><Glyph name="menu" /></button>
      <span className="studio-bar-title">Control room</span>
      <div className="studio-account"><span className="avatar" aria-hidden="true">{user.username.slice(0, 1).toUpperCase()}</span><span>{user.username}</span>
      <button className="secondary" disabled={logout.isPending} onClick={() => logout.mutate(undefined, { onSuccess: () => void navigate("/login", { replace: true }) })}>{logout.isPending ? "Signing out…" : "Log out"}</button></div>
    </header>
    <aside id="studio-sidebar" className={expanded ? "studio-sidebar expanded" : "studio-sidebar"}>
      <Brand /><AppNavigation onNavigate={() => { if (expanded) { setExpanded(false); content.current?.focus(); } }} />
    </aside>
    <div className="studio-content" id="studio-content" ref={content} tabIndex={-1}>
      {logout.error ? <InlineError error={logout.error} /> : null}{children}
    </div>
  </div>;
}
