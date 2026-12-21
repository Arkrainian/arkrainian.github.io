import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/pages/Home';
import Projects from './components/pages/Projects';
import ProjectDetail from './components/pages/ProjectDetail';
import Record from './components/pages/Record';
import RoleDetail from './components/pages/RoleDetail';
import ResumePage from './components/pages/ResumePage';
import { ContactPage, NotFound, Privacy, Thanks } from './components/pages/Simple';

const AuthShell = lazy(() => import('./components/admin/AuthShell'));
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const Dashboard = lazy(() => import('./components/admin/Dashboard'));
const Login = lazy(() => import('./components/admin/Login'));
const MFAChallenge = lazy(() => import('./components/admin/MFAChallenge'));

// Pages from the old site, now sections of the record.
const SECTIONS = ['experience', 'leadership', 'education', 'awards', 'skills'];

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<AuthShell />}>
          <Route path="/login" element={<Login />} />
          <Route path="/mfa" element={<MFAChallenge />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="settings" element={<div style={{ padding: '2rem' }}>Settings view in progress...</div>} />
          </Route>
        </Route>

        <Route element={<Layout><Outlet /></Layout>}>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/record" element={<Record />} />
          <Route path="/leadership/:slug" element={<RoleDetail />} />
          {SECTIONS.map((section) => (
            <Route key={section} path={`/${section}`} element={<Navigate to="/record" replace state={{ section }} />} />
          ))}
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/thanks" element={<Thanks />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/about" element={<Navigate to="/" replace />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/resume-2" element={<ResumePage version={2} />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
