import { Navigate, RouterProvider, createBrowserRouter } from "react-router-dom";
import Layout from "./layouts/Layout";
import AuthLayout from "./layouts/AuthLayout";
import DashLayout from "./layouts/DashLayout";
import NotFoundPage from "./pages/NotFoundPage";
import HomePage from "./pages/LandingPages/HomePage";
import AboutPage from "./pages/LandingPages/AboutPage";
import ArticleListPage from "./pages/LandingPages/ArticleListPage";
import ArticlePage from "./pages/LandingPages/ArticlePage";
import SignInPage from "./pages/AuthPages/SignInPage";
import SignUpPage from "./pages/AuthPages/SignUpPage";
import DashboardPage from "./pages/DashboardPages/Dashboardpage";
import ReportsPage from "./pages/DashboardPages/ReportPages";
import UsersPage from "./pages/DashboardPages/UserPage";
import DashArticleListPage from "./pages/DashboardPages/DashArticleListPage";
import { getCurrentSession } from "./services/UserService";

const RequireAuth = ({ children }) => {
  const session = getCurrentSession();

  if (!session) {
    return <Navigate to="/signin" replace />;
  }

  return children;
};

const RequireAdmin = ({ children }) => {
  const session = getCurrentSession();

  if (!session) {
    return <Navigate to="/signin" replace />;
  }

  if (session.user.role !== "Admin") {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};
  
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFoundPage />,
    
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "articles",
        element: <ArticleListPage />,
      },
      {
        path: "articles/:name",
        element: <ArticlePage />,
      },
      {
        path: "signin",
        element: (
          <AuthLayout
            title="Secure sign in for executive systems"
            subtitle="Access the Lex Luthor Corporation interface using your secure account credentials."
          >
            <SignInPage />
          </AuthLayout>
        ),
      },
      {
        path: "signup",
        element: (
          <AuthLayout
            title="Create a new executive access account"
            subtitle="Register a new profile while preserving the same corporate visual identity from Lab Activity 3."
          >
            <SignUpPage />
          </AuthLayout>
        ),
      },
    ],
  },
  {
    path: "/auth/signin",
    element: <Navigate to="/signin" replace />,
  },
  {
    path: "/auth/signup",
    element: <Navigate to="/signup" replace />,
  },
  {
    path: "/dashboard",
    element: (
      <RequireAuth>
        <DashLayout />
      </RequireAuth>
    ),
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "reports",
        element: <ReportsPage />,
      },
      {
        path: "articles",
        element: <DashArticleListPage />,
      },
      {
        path: "article",
        element: <DashArticleListPage />,
      },
      {
        path: "users",
        element: (
          <RequireAdmin>
            <UsersPage />
          </RequireAdmin>
        ),
      },
    ],
  },
]);

const App = () => <RouterProvider router={router} />;

export default App;
