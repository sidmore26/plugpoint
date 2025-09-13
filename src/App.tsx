import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Layouts and Guards
import AppLayout from './components/AppLayout';
import ProtectedRoute from './components/ProtectedRoute';

// Auth Screens
import LoginScreen from './screens/auth/LoginScreen';
import SignupScreen from './screens/auth/SignupScreen';

// Main App Screens
import HomeScreen from './screens/HomeScreen';
import MapScreen from './screens/MapScreen';
import SlotSelectionScreen from './screens/SlotSelectionScreen';
import ChargingSessionScreen from './screens/ChargingSessionScreen';
import PaymentScreen from './screens/PaymentScreen';
import HistoryScreen from './screens/HistoryScreen';
import ProfileScreen from './screens/ProfileScreen';
import SettingsScreen from './screens/SettingsScreen';
import QRScannerScreen from './screens/QRScannerScreen';

// A component to handle redirecting authenticated users away from auth pages
const AuthRedirect = () => {
  const { user, isLoading } = useAuth();
  if (isLoading) return null; // Or a loading indicator
  return user ? <Navigate to="/home" replace /> : <Outlet />;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth Routes: accessible only when not logged in */}
      <Route element={<AuthRedirect />}>
        <Route path="/login" element={<LoginScreen />} />
        <Route path="/signup" element={<SignupScreen />} />
      </Route>

      {/* Protected Main App Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route path="/home" element={<HomeScreen />} />
          <Route path="/map" element={<MapScreen />} />
          <Route path="/history" element={<HistoryScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
          <Route path="/slot-selection" element={<SlotSelectionScreen />} />
          <Route path="/charging-session" element={<ChargingSessionScreen />} />
          <Route path="/payment" element={<PaymentScreen />} />
          <Route path="/settings" element={<SettingsScreen />} />
          <Route path="/qr-scanner" element={<QRScannerScreen />} />
        </Route>
      </Route>
      
      {/* Default Route */}
      <Route path="*" element={<Navigate to="/home" replace />} />
    </Routes>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;
