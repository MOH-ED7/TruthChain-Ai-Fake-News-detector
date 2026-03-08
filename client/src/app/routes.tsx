import { createBrowserRouter } from "react-router";
import { Navigate, useLocation } from "react-router";
import { useAuth } from "./contexts/AuthContext";
import { Layout } from "./components/Layout";
import { LandingPage } from "./pages/LandingPage";
import { SubmitNewsPage } from "./pages/SubmitNewsPage";
import { ResultPage } from "./pages/ResultPage";
import { BlockchainPage } from "./pages/BlockchainPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { LoginPage } from "./pages/LoginPage";
import { SignupPage } from "./pages/SignupPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SettingsPage } from "./pages/SettingsPage";
import { HistoryPage } from "./pages/HistoryPage";
import { TermsPage } from "./pages/TermsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { ForgotPasswordPage } from "./pages/ForgotPasswordPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { FeedbackPage } from "./pages/FeedbackPage";

function withAuth(Component: React.ComponentType) {
  function ProtectedComponent() {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if (!isAuthenticated) {
      return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    }

    return <Component />;
  }

  return ProtectedComponent;
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: LandingPage },
      { path: "submit", Component: withAuth(SubmitNewsPage) },
      { path: "result/:id", Component: withAuth(ResultPage) },
      { path: "blockchain", Component: withAuth(BlockchainPage) },
      { path: "admin", Component: withAuth(AdminDashboard) },
      { path: "login", Component: LoginPage },
      { path: "signup", Component: SignupPage },
      { path: "profile", Component: withAuth(ProfilePage) },
      { path: "settings", Component: withAuth(SettingsPage) },
      { path: "history", Component: withAuth(HistoryPage) },
      { path: "terms", Component: TermsPage },
      { path: "privacy", Component: PrivacyPage },
      { path: "forgot-password", Component: ForgotPasswordPage },
      { path: "about", Component: AboutPage },
      { path: "contact", Component: ContactPage },
      { path: "feedback", Component: FeedbackPage },
    ],
  },
]);
