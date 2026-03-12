import ReportFoundItem from "./pages/ReportFoundItem";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider, useApp } from "@/context/AppContext";
import LoginPage from "@/pages/LoginPage";
import StudentDashboard from "@/pages/StudentDashboard";
import ReportLostItem from "@/pages/ReportLostItem";
import MyPosts from "@/pages/MyPosts";
import AllLostItems from "@/pages/AllLostItems";
import NotificationsPage from "@/pages/NotificationsPage";
import ArchivePage from "@/pages/ArchivePage";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminLostReports from "@/pages/AdminLostReports";
import AdminFoundReports from "@/pages/AdminFoundReports";
import AdminSubmitFound from "@/pages/AdminSubmitFound";
import NotFound from "@/pages/NotFound";

const ProtectedRoute: React.FC<{ children: React.ReactNode; role?: "student" | "admin" }> = ({ children, role }) => {
  const { user } = useApp();
  if (!user) return <Navigate to="/" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  return <>{children}</>;
};

const AppRoutes = () => {
  const { user } = useApp();

  return (
    <Routes>
      <Route path="/report-found" element={<ReportFoundItem />} />
      <Route path="/" element={user ? <Navigate to={user.role === "admin" ? "/admin" : "/dashboard"} replace /> : <LoginPage />} />
      <Route path="/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
      <Route path="/report" element={<ProtectedRoute role="student"><ReportLostItem /></ProtectedRoute>} />
      <Route path="/my-posts" element={<ProtectedRoute role="student"><MyPosts /></ProtectedRoute>} />
      <Route path="/all-lost-items" element={<ProtectedRoute role="student"><AllLostItems /></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute role="student"><NotificationsPage /></ProtectedRoute>} />
      <Route path="/archive" element={<ProtectedRoute role="student"><ArchivePage /></ProtectedRoute>} />
      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/lost-reports" element={<ProtectedRoute role="admin"><AdminLostReports /></ProtectedRoute>} />
      <Route path="/admin/found-reports" element={<ProtectedRoute role="admin"><AdminFoundReports /></ProtectedRoute>} />
      <Route path="/admin/submit-found" element={<ProtectedRoute role="admin"><AdminSubmitFound /></ProtectedRoute>} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const App = () => (
  <AppProvider>
    <TooltipProvider>
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </AppProvider>
);

export default App;
