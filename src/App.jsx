import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Plants from "./pages/Plants";
import Suppliers from "./pages/Suppliers";
import Materials from "./pages/Materials";
import AddPlant from "./pages/AddPlant";
import EditPlant from "./pages/EditPlant";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import LoginPage from "./pages/LoginPage";
import PublicHome from "./pages/public/PublicHome";
import PublicLayout from "./components/public/PublicLayout";
import AboutPage from "./pages/public/AboutPage";
import PlantsPage from "./pages/public/PlantsPage";
import GuidePage from "./pages/public/GuidePage";
import ContactPage from "./pages/public/ContactPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<PublicLayout><PublicHome /></PublicLayout>} />
        <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
        <Route path="/plants" element={<PublicLayout><PlantsPage /></PublicLayout>} />
        <Route path="/guide" element={<PublicLayout><GuidePage /></PublicLayout>} />
        <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
        
        {/* Authentication */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Admin Routes */}
        <Route path="/admin" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/admin/plants" element={<ProtectedRoute><Plants /></ProtectedRoute>} />
        <Route path="/admin/suppliers" element={<ProtectedRoute><Suppliers /></ProtectedRoute>} />
        <Route path="/admin/materials" element={<ProtectedRoute><Materials /></ProtectedRoute>} />
        <Route path="/admin/add-plant" element={<ProtectedRoute><AddPlant /></ProtectedRoute>} />
        <Route path="/admin/edit-plant/:id" element={<ProtectedRoute><EditPlant /></ProtectedRoute>} />
        <Route path="/admin/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        {/* 404 Wildcard */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;