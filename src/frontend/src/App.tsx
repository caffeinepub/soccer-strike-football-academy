import Layout from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Events from "@/pages/Events";
import Gallery from "@/pages/Gallery";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import AddEvent from "@/pages/admin/AddEvent";
import AdminLayout from "@/pages/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/Dashboard";
import ManagePlayers from "@/pages/admin/ManagePlayers";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster richColors position="top-right" />
    </>
  ),
});

const layoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

const homeRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/",
  component: Home,
});

const aboutRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/about",
  component: About,
});

const registerRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/register",
  component: Register,
});

const loginRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/login",
  component: Login,
});

const contactRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/contact",
  component: Contact,
});

const galleryRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/gallery",
  component: Gallery,
});

const eventsRoute = createRoute({
  getParentRoute: () => layoutRoute,
  path: "/events",
  component: Events,
});

const adminLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminLayout,
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/",
  component: AdminDashboard,
});

const addEventRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/add-event",
  component: AddEvent,
});

const managePlayersRoute = createRoute({
  getParentRoute: () => adminLayoutRoute,
  path: "/manage-players",
  component: ManagePlayers,
});

const routeTree = rootRoute.addChildren([
  layoutRoute.addChildren([
    homeRoute,
    aboutRoute,
    registerRoute,
    loginRoute,
    contactRoute,
    galleryRoute,
    eventsRoute,
  ]),
  adminLayoutRoute.addChildren([
    adminDashboardRoute,
    addEventRoute,
    managePlayersRoute,
  ]),
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
