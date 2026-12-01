import { lazy, Suspense } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { Shell } from "@/components/layout/shell";
import { COMMUNITY_ROUTE } from "@/data/community";

const wrap = (C: React.LazyExoticComponent<React.ComponentType>) => (
  <Suspense fallback={<p role="status" className="section" style={{ color: "var(--muted-fg)", minHeight: "60vh" }}>Loading…</p>}>
    <C />
  </Suspense>
);

const Home        = lazy(() => import("@/pages/home"));
const About       = lazy(() => import("@/pages/about"));
const Team        = lazy(() => import("@/pages/team"));
const Events      = lazy(() => import("@/pages/events"));
const EventDetail = lazy(() => import("@/pages/event-detail"));
const Programs    = lazy(() => import("@/pages/programs"));
const Community   = lazy(() => import("@/pages/community"));
const Contact     = lazy(() => import("@/pages/contact"));
const NotFound    = lazy(() => import("@/pages/not-found"));

export const router = createBrowserRouter([
  {
    element: <Shell />,
    children: [
      { path: "/",                   element: wrap(Home) },
      { path: "/about",              element: wrap(About) },
      { path: "/team",               element: wrap(Team) },
      { path: "/events",             element: wrap(Events) },
      { path: "/events/:slug",       element: wrap(EventDetail) },
      { path: "/programs",           element: wrap(Programs) },
      { path: COMMUNITY_ROUTE,     element: wrap(Community) },
      { path: "/contact",            element: wrap(Contact) },
      // Faculty Coordinator page removed — redirect to Team guidance section
      { path: "/faculty-coordinator", element: <Navigate to="/team#faculty-guidance" replace /> },
      { path: "/faculty",             element: <Navigate to="/team#faculty-guidance" replace /> },
      { path: "*",                   element: wrap(NotFound) },
    ],
  },
]);
