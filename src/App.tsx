import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { PageShell } from './components/PageShell';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { SchoolBookingPage } from './pages/school/SchoolBookingPage';
import { SchoolFeedbackPage } from './pages/school/SchoolFeedbackPage';
import { SchoolHomePage } from './pages/school/SchoolHomePage';
import { SchoolProgramPage } from './pages/school/SchoolProgramPage';
import { PermissionPage } from './pages/student/PermissionPage';
import { StudentDayPage } from './pages/student/StudentDayPage';
import { StudentHomePage } from './pages/student/StudentHomePage';

const router = createBrowserRouter([
  {
    element: <PageShell />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/school', element: <SchoolHomePage /> },
      { path: '/school/program', element: <SchoolProgramPage /> },
      { path: '/school/book', element: <SchoolBookingPage /> },
      { path: '/school/feedback', element: <SchoolFeedbackPage /> },
      { path: '/student', element: <StudentHomePage /> },
      { path: '/student/day', element: <StudentDayPage /> },
      { path: '/student/permission', element: <PermissionPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);


//test for coimmit
export default function App() {
  return <RouterProvider router={router} future={{ v7_startTransition: true }} />;
}
