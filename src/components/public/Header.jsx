
import { NavLink, Link } from 'react-router-dom';

// Danh sách các mục trên thanh điều hướng
const tabs = [
  { to: '/gioi-thieu', label: 'Trang chủ', end: true },
  { to: '/khoa-hoc', label: 'Khóa học' },
  { to: '/khoa-hoc?category=robot-iot', label: 'Bộ robot và IoT' },
  { to: '/khoa-hoc?category=lap-trinh', label: 'Phần mềm lập trình' },
  { to: '/lop-hoc', label: 'Lớp học' },
  { to: '/tin-tuc', label: 'Tin tức' },
];

export default function Header() {
  return (
    <header className="site-header">

      {/* KHU VỰC LOGO VÀ TÀI KHOẢN */}
      <div className="header-main">

        <Link className="brand" to="/">
          <span className="brand-mark">✦</span>

          <span className="brand-name">
            Mekivo <strong>Academy</strong>
          </span>
        </Link>

        <div className="auth-actions">
          <Link
            className="button button-outline"
            //to="/dang-nhap"
            to="/"
          >
            Đăng nhập
          </Link>

          <Link
            className="button button-primary"
            to="/dang-ky"
          >
            Đăng ký
          </Link>
        </div>

      </div>

      {/* THANH ĐIỀU HƯỚNG */}
      <nav className="main-nav">
        <div className="nav-inner">

          {tabs.map((tab) => (
            <NavLink
              key={tab.label}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `nav-link ${isActive ? 'active' : ''}`
              }
            >
              {tab.label}
            </NavLink>
          ))}

        </div>
      </nav>

    </header>
  );
}
