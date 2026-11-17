
import { Routes, Route, Navigate } from 'react-router-dom';

import PublicLayout from './components/public/Layout';
import LMSLayout from './components/lms/LMSLayout';

import Home from './pages/public/Home';
import Courses from './pages/public/Courses';
import Login from './pages/public/Login';
import News from './pages/public/News';

import Classroom from './pages/lms/Classroom';
import Dashboard from './pages/lms/Dashboard';

export default function App() {
  return (
    <Routes>

      {/* WEBSITE GIỚI THIỆU */}
      <Route element={<PublicLayout />}>
        <Route path="/gioi-thieu" element={<Home />} />
        <Route path="/khoa-hoc" element={<Courses />} />
        <Route path="/dang-nhap" element={<Login />} />
        <Route path="/dang-ky" element={<Login />} />
        <Route path="/lop-hoc" element={<Classroom />} />
         <Route path="/tin-tuc" element={<News />} />
      </Route>

      {/* KHU VỰC LMS */}
      <Route element={<LMSLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/classroom" element={<Classroom />} />
      </Route>

      {/* MẶC ĐỊNH ĐÃ ĐĂNG NHẬP */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      {/* ĐƯỜNG DẪN KHÔNG TỒN TẠI */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />

    </Routes>
  );
}
