import { Navigate, Route, Routes } from 'react-router-dom'
import { RequireRole } from './components/RequireRole'
import { useAuth } from './contexts/AuthContext'
import { DashboardLayout } from './layouts/DashboardLayout'
import Login from './pages/Login'
import PaymentSuccess from './pages/PaymentSuccess'
import AdminClients from './pages/admin/AdminClients'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminPayments from './pages/admin/AdminPayments'
import AdminPlans from './pages/admin/AdminPlans'
import AdminReports from './pages/admin/AdminReports'
import AdminSettings from './pages/admin/AdminSettings'
import AdminUsers from './pages/admin/AdminUsers'
import ClientAppointments from './pages/client/ClientAppointments'
import ClientDashboard from './pages/client/ClientDashboard'
import ClientHealthForm from './pages/client/ClientHealthForm'
import ClientPayments from './pages/client/ClientPayments'
import ClientPlans from './pages/client/ClientPlans'
import ClientReports from './pages/client/ClientReports'
import RecepAppointments from './pages/receptionist/RecepAppointments'
import RecepBlogs from './pages/receptionist/RecepBlogs'
import RecepCalendar from './pages/receptionist/RecepCalendar'
import RecepClients from './pages/receptionist/RecepClients'
import RecepDashboard from './pages/receptionist/RecepDashboard'
import RecepNotifications from './pages/receptionist/RecepNotifications'
import RecepPlanTracking from './pages/receptionist/RecepPlanTracking'

function HomeRedirect() {
  const { isAuthenticated, user } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  const map = {
    admin: '/admin/dashboard',
    receptionist: '/receptionist/dashboard',
    client: '/client/dashboard',
  }
  return <Navigate to={map[user.role]} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/payment/success" element={<PaymentSuccess />} />
      <Route path="/" element={<HomeRedirect />} />

      <Route
        path="/admin"
        element={
          <RequireRole roles={['admin']}>
            <DashboardLayout />
          </RequireRole>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="clients" element={<AdminClients />} />
        <Route path="plans" element={<AdminPlans />} />
        <Route path="reports" element={<AdminReports />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="settings" element={<AdminSettings />} />
      </Route>

      <Route
        path="/receptionist"
        element={
          <RequireRole roles={['receptionist']}>
            <DashboardLayout />
          </RequireRole>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<RecepDashboard />} />
        <Route path="clients" element={<RecepClients />} />
        <Route path="appointments" element={<RecepAppointments />} />
        <Route path="plans" element={<RecepPlanTracking />} />
        <Route path="notifications" element={<RecepNotifications />} />
        <Route path="blogs" element={<RecepBlogs />} />
        <Route path="calendar" element={<RecepCalendar />} />
      </Route>

      <Route
        path="/client"
        element={
          <RequireRole roles={['client']}>
            <DashboardLayout />
          </RequireRole>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<ClientDashboard />} />
        <Route path="plans" element={<ClientPlans />} />
        <Route path="health" element={<ClientHealthForm />} />
        <Route path="reports" element={<ClientReports />} />
        <Route path="appointments" element={<ClientAppointments />} />
        <Route path="payments" element={<ClientPayments />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
