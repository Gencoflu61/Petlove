import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth, AuthProvider } from "./contexts/AuthContext";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NewsPage from "./pages/NewsPage";
import ProfilePage from "./pages/ProfilePage";
import AddPetPage from "./pages/AddPetPage";
import FriendsPage from "./pages/FriendsPage";
import NoticesPage from "./pages/NoticesPage";

// Özel rota: sadece giriş yapmış kullanıcılar görebilir
function PrivateRoute({ children }) {
  const { currentUser } = useAuth();

  return currentUser ? children : <Navigate to="/login" />;
}
// Giriş yapmış kullanıcı login/register sayfalarını göremez
function PublicRoute({ children }) {
  const { currentUser } = useAuth();

 return !currentUser ? children : <Navigate to="/profile" />;
}
function AppRoutes() {
  return (
   <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="notices" element={<NoticesPage />} />
        <Route path="friends" element={<FriendsPage />} />
        <Route path="register" element={<PublicRoute><RegisterPage /></PublicRoute>} />
        <Route path="login" element={<PublicRoute><LoginPage /></PublicRoute>} />
        <Route path="profile" element={<PrivateRoute><ProfilePage /></PrivateRoute>} />
        <Route path="add-pet" element={<PrivateRoute><AddPetPage /></PrivateRoute>} />
      </Route>
    </Routes>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}   