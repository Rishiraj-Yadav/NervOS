import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { describe, expect, it } from "vitest";
import { AppNavigation } from "./AppNavigation";
import { ControlRoom } from "./ControlRoom";
import { DashboardPage } from "../pages/DashboardPage";
import { renderWithRouter } from "../test/render";
import { server } from "../test/server";

describe("control room", () => {
  it("marks the Overview alias and run-inspection parent in navigation", () => {
    const routes = [{ path: "*", element: <AppNavigation /> }];
    const home = renderWithRouter(routes, { initialEntries: ["/dashboard"] });
    expect(screen.getByRole("link", { name: "Navigate to dashboard" })).toHaveAttribute("aria-current", "page");
    home.unmount();
    renderWithRouter(routes, { initialEntries: ["/runs/2"] });
    expect(screen.getByRole("link", { name: "Navigate to workflows" })).toHaveAttribute("aria-current", "location");
  });

  it("closes the workspace menu on Escape and returns focus", async () => {
    const user = userEvent.setup();
    renderWithRouter([{ path: "*", element: <ControlRoom user={{id:1,username:"Operator",role:"admin",is_active:true}}><main>Workspace</main></ControlRoom> }]);
    const toggle = screen.getByRole("button", { name: "Workspace navigation" });
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("shows the observed workload and does not infer availability from queue length", async () => {
    server.use(http.get("/api/v1/runtime-health", () => HttpResponse.json({
      observed_at: "2026-01-01T00:00:00Z", execution_available: false,
      owner_jobs: { running: 7 }, package_sandbox: { supported: false, platform: "test", backend: null, reason: "Test" },
    })));
    renderWithRouter([{ path: "/", element: <DashboardPage /> }]);
    const snapshot = within(screen.getByRole("region", { name: "Runtime snapshot" }));
    expect(await snapshot.findByText("Not observed")).toBeVisible();
    expect(snapshot.getByText("7")).toBeVisible();
  });

  it("shows an unavailable snapshot, not zero work, when health cannot be read", async () => {
    server.use(http.get("/api/v1/runtime-health", () => HttpResponse.json({error:{code:"unavailable",message:"Unavailable"}}, {status:503})));
    renderWithRouter([{ path: "/", element: <DashboardPage /> }]);
    const snapshot = within(screen.getByRole("region", { name: "Runtime snapshot" }));
    expect(await snapshot.findByText(/snapshot unavailable/i)).toBeVisible();
    expect(snapshot.queryByText("0")).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Open agents" })).toHaveAttribute("href", "/agents");
  });
});
