import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Dashboard from './pages/dashboard/Dashboard';
import AdmissionDashboard from './pages/admission/ApplicationsList'; // Using this as main admission page
import NewAdmission from './pages/admission/NewAdmission';
import FeeDashboard from './pages/fees/FeeDashboard';
import StudentFees from './pages/fees/StudentFees';
import HostelDashboard from './pages/hostel/HostelDashboard';
import RoomAllocation from './pages/hostel/RoomAllocation';
import TransportDashboard from './pages/transport/TransportDashboard';
import RoutesPage from './pages/transport/Routes';
import InventoryDashboard from './pages/inventory/InventoryDashboard';
import HRDashboard from './pages/hr-payroll/HRDashboard';
import Payroll from './pages/hr-payroll/Payroll';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        
        {/* ERP Routes */}
        <Route 
          path="/dashboard" 
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          } 
        />
        
        <Route 
          path="/admissions" 
          element={
            <DashboardLayout>
              <AdmissionDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/admissions/new" 
          element={
            <DashboardLayout>
              <NewAdmission />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/fees" 
          element={
            <DashboardLayout>
              <FeeDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/fees/students" 
          element={
            <DashboardLayout>
              <StudentFees />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/hostel" 
          element={
            <DashboardLayout>
              <HostelDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/hostel/allocation" 
          element={
            <DashboardLayout>
              <RoomAllocation />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/transport" 
          element={
            <DashboardLayout>
              <TransportDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/transport/routes" 
          element={
            <DashboardLayout>
              <RoutesPage />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/inventory" 
          element={
            <DashboardLayout>
              <InventoryDashboard />
            </DashboardLayout>
          } 
        />

        <Route 
          path="/hr-payroll" 
          element={
            <DashboardLayout>
              <HRDashboard />
            </DashboardLayout>
          } 
        />
        <Route 
          path="/hr-payroll/payroll" 
          element={
            <DashboardLayout>
              <Payroll />
            </DashboardLayout>
          } 
        />

        {/* Redirect old admin routes to new dashboard */}
        <Route path="/admin/*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
