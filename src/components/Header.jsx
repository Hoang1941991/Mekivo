import { NavLink } from 'react-router-dom'

const tabs = [
  { to: '/', label: 'Trang chủ' },
  { to: '/khoa-hoc', label: 'Khóa học' },
  { to: '/lop-hoc', label: 'Lớp học' },
  { to: '/giao-vien', label: 'Giáo viên' },
]

export default function Header() {
  return (
    <header className="header">
      <div className="logo">🤖 Mekivo <span>Academy</span></div>
      <nav className="menu">
        {tabs.map((t) => (
          <NavLink
            key={t.to}
            to={t.to}
            end={t.to === '/'}
            className={({ isActive }) => (isActive ? 'tab active' : 'tab')}
          >
            {t.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}