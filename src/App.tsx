import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { PageShell } from "./components/PageShell";
import { MenuPage } from "./pages/MenuPage";
import { HomePage } from "./pages/HomePage";
import { BoardGamesPage } from "./pages/BoardGamesPage";
import { BowlingPage } from "./pages/BowlingPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SchoolBookingPage } from "./pages/school/SchoolBookingPage";
import { SchoolHomePage } from "./pages/school/SchoolHomePage";
import { SchoolProgramPage } from "./pages/school/SchoolProgramPage";
import { PermissionPage } from "./pages/student/PermissionPage";
import { StudentDayPage } from "./pages/student/StudentDayPage";
import { StudentHomePage } from "./pages/student/StudentHomePage";
import { AdminArea } from "./pages/admin/AdminContext";
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";

import { AdminMenuPage, AdminBoardGamesPage } from "./pages/admin/AdminMenuPage";
import { trackPageView } from './services/analytics';

const router = createBrowserRouter([
  {
    path: "/admin",
    element: <AdminArea />,
    children: [
      { path: "login", element: <AdminLoginPage /> },
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboardPage key="overview" /> },
          { path: "menu", element: <AdminMenuPage /> },
          { path: "boardgames", element: <AdminBoardGamesPage /> },
          {
            path: "bookings",
            element: <AdminDashboardPage key="bookings" all />,
          },
        ],
      },
    ],
  },
  {
    element: <PageShell />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/menu", element: <MenuPage /> },
      { path: "/boardgames", element: <BoardGamesPage /> },
      { path: "/bowling", element: <BowlingPage /> },
      { path: "/school", element: <SchoolHomePage /> },
      { path: "/schools", element: <SchoolHomePage /> },
      { path: "/school/program", element: <SchoolProgramPage /> },
      { path: "/school/book", element: <SchoolBookingPage /> },
      { path: "/student", element: <StudentHomePage /> },
      { path: "/student/day", element: <StudentDayPage /> },
      { path: "/student/permission", element: <PermissionPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

// Router subscriptions run outside React effects, including when entering admin routes.
// The service deduplicates rerenders, hash changes, aliases and repeated initialization.
trackPageView();
router.subscribe(() => trackPageView());

//test for coimmit
export default function App() {
  return (
    <RouterProvider router={router} future={{ v7_startTransition: true }} />
  );
}

//this app was NOT made by rat, shwaya
