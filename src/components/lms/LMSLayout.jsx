
import { NavLink, Link, Outlet } from 'react-router-dom';

import '../../styles/lms.css';

const menuItems = [
  { to: '/dashboard', label: 'Tổng quan', icon: '▦', end: true },
  { to: '/my-courses', label: 'Khóa học của tôi', icon: '▣' },
  { to: '/learning-path', label: 'Lộ trình học', icon: '⌘' },
  { to: '/assignments', label: 'Bài tập', icon: '✎' },
  { to: '/schedule', label: 'Lịch học', icon: '▦' },
  { to: '/course-catalog', label: 'Danh mục khóa học', icon: '◎' },
];

export default function LMSLayout() {
  return (
    <div className="lms-layout">

      <aside className="lms-sidebar">
        <Link to="/gioi-thieu" >
        <div className="lms-brand">
          
            <div className="lms-brand-icon">M</div>
            <div>
              <strong>Mekivo Academy</strong>
              <small>NỀN TẢNG HỌC TẬP LMS</small>
            </div>
        </div>
        </Link>
        
        <div className="sidebar-section">
          <small>HỌC TẬP</small>

          {menuItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'active' : ''}`
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="sidebar-bottom">
          <Link to="/gioi-thieu">← Website giới thiệu</Link>
        </div>

      </aside>

      <div className="lms-main">

        <header className="lms-topbar">
          <div>
            LMS - Learning Management System
          </div>

          <div className="lms-user">
            <span>🔔</span>
            <span>H</span>
            <strong>Hoàng</strong>
          </div>
        </header>

        <main className="lms-content">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
