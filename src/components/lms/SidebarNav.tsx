'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import {
  IconAssignments,
  IconCatalog,
  IconCourses,
  IconDashboard,
  IconPath,
  IconSchedule,
  type IconComponent,
} from '@/components/common/Icons'

type MenuItem = {
  to: string
  label: string
  icon: IconComponent
  end?: boolean
}

const menuItems: MenuItem[] = [
  { to: '/dashboard', label: 'Tổng quan', icon: IconDashboard, end: true },
  { to: '/my-courses', label: 'Khóa học của tôi', icon: IconCourses },
  { to: '/learning-path', label: 'Lộ trình học', icon: IconPath },
  { to: '/assignments', label: 'Bài tập', icon: IconAssignments },
  { to: '/schedule', label: 'Lịch học', icon: IconSchedule },
  { to: '/course-catalog', label: 'Danh mục khóa học', icon: IconCatalog },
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
          title={item.label}
          className={`sidebar-link ${isActive(item) ? 'active' : ''}`}
        >
          <span className="link-icon">
            <item.icon size={26} />
          </span>
          <span className="link-label">{item.label}</span>
        </Link>
      ))}
    </>
  )
}
