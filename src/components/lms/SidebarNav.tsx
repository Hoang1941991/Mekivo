'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

type MenuItem = {
  to: string
  label: string
  icon: string
  end?: boolean
}

const menuItems: MenuItem[] = [
  { to: '/dashboard', label: 'Tổng quan', icon: '▦', end: true },
  { to: '/my-courses', label: 'Khóa học của tôi', icon: '▣' },
  { to: '/learning-path', label: 'Lộ trình học', icon: '⌘' },
  { to: '/assignments', label: 'Bài tập', icon: '✎' },
  { to: '/schedule', label: 'Lịch học', icon: '▦' },
  { to: '/course-catalog', label: 'Danh mục khóa học', icon: '◎' },
]

export default function SidebarNav() {
  const pathname = usePathname()

  function isActive(item: MenuItem): boolean {
    if (item.end) return pathname === item.to
    return pathname === item.to || pathname.startsWith(item.to + '/')
  }

  return (
    <>
      {menuItems.map((item) => (
        <Link
          key={item.to}
          href={item.to}
          className={`sidebar-link ${isActive(item) ? 'active' : ''}`}
        >
          <span>{item.icon}</span>
          {item.label}
        </Link>
      ))}
    </>
  )
}