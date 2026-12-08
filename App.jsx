import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import MyAppointmentsPage from './pages/MyAppointmentsPage';
const DoctorPanel = lazy(() => import('./components/DoctorPanel'));
export default function App() {
  return <><NavBar /><main><Routes>
    <Route path="/" element={<LoginPage />} />
    <Route element={<ProtectedRoute />}>
      <Route path="/book" element={<BookAppointmentPage />} />
      <Route path="/my-appointments" element={<MyAppointmentsPage />} />
    </Route>
    <Route element={<ProtectedRoute role="doctor" />}>
      <Route path="/doctor" element={<Suspense fallback={<p className="panel">Loading doctor tools…</p>}><DoctorPanel /></Suspense>} />
    </Route>
    <Route path="*" element={<section className="panel"><h1>Page not found</h1></section>} />
  </Routes></main></>;
}
