import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import LoginForm from './components/LoginForm.jsx';
import RegistrationForm from './components/RegistrationForm.jsx';
import AdminSidebar from './components/AdminSidebar.jsx';
import DashboardManagement from './pages/admin/DashboardManagement.jsx';
import SaleManagement from './pages/admin/SaleManagement.jsx';
import PurchaseManagement from './pages/admin/PurchaseManagement.jsx';
import TablesManagement from './pages/admin/TablesManagement.jsx';
import FoodsManagement from './pages/admin/FoodsManagement.jsx';
import IngredientsManagement from './pages/admin/IngredientsManagement.jsx';
import AccountingManagement from './pages/admin/AccountingManagement.jsx';
import PeopleManagement from './pages/admin/PeopleManagement.jsx';
import ReportsManagement from './pages/admin/ReportsManagement.jsx';
import HRMManagement from './pages/admin/HRMManagement.jsx';
import UsersManagement from './pages/admin/UsersManagement.jsx';
import UtilitiesManagement from './pages/admin/UtilitiesManagement.jsx';
import SettingManagement from './pages/admin/SettingManagement.jsx';
import MyAccountManagement from './pages/admin/MyAccountManagement.jsx';
import { Outlet } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-3xl font-bold">Welcome</h1>
    </div>
  );
}

function AdminPanel() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-8 ml-72">
          <h1 className="text-2xl font-semibold mb-4">Admin Panel</h1>
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="pt-16">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegistrationForm />} />
          <Route path="/admin-panel" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>}>
            <Route index element={<DashboardManagement />} />
            <Route path="sale" element={<SaleManagement />} />
            <Route path="purchase" element={<PurchaseManagement />} />
            <Route path="tables" element={<TablesManagement />} />
            <Route path="foods" element={<FoodsManagement />} />
            <Route path="ingredients" element={<IngredientsManagement />} />
            <Route path="accounting" element={<AccountingManagement />} />
            <Route path="people" element={<PeopleManagement />} />
            <Route path="reports" element={<ReportsManagement />} />
            <Route path="hrm" element={<HRMManagement />} />
            <Route path="users" element={<UsersManagement />} />
            <Route path="utilities" element={<UtilitiesManagement />} />
            <Route path="setting" element={<SettingManagement />} />
            <Route path="my-account" element={<MyAccountManagement />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}