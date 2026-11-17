import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router-dom";
import { Shell } from "@/components/layout/shell";
const wrap = (C: React.LazyExoticComponent<React.ComponentType>) => <Suspense fallback={<p role="status" className="section">Loading…</p>}><C /></Suspense>;
const Home = lazy(() => import("@/pages/home")), About = lazy(() => import("@/pages/about")), Team = lazy(() => import("@/pages/team")),
  Events = lazy(() => import("@/pages/events")), EventDetail = lazy(() => import("@/pages/event-detail")),
  Programs = lazy(() => import("@/pages/programs")), Contact = lazy(() => import("@/pages/contact")), NotFound = lazy(() => import("@/pages/not-found")),
  FacultyCoordinator = lazy(() => import("@/pages/faculty-coordinator"));
export const router = createBrowserRouter([{ element: <Shell />, children: [
  { path: "/", element: wrap(Home) }, { path: "/about", element: wrap(About) }, { path: "/team", element: wrap(Team) },
  { path: "/faculty-coordinator", element: wrap(FacultyCoordinator) },
  { path: "/events", element: wrap(Events) }, { path: "/events/:slug", element: wrap(EventDetail) },
  { path: "/programs", element: wrap(Programs) }, { path: "/contact", element: wrap(Contact) }, { path: "*", element: wrap(NotFound) },
] }]);
