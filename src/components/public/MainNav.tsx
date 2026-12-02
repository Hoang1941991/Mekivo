'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'

import {
  IconAI,
  IconAssignments,
  IconCourses,
  IconDashboard,
  IconEngineering,
  IconSchedule,
  type IconComponent,
} from '@/components/common/Icons'

type Tab = {
  href: string
  label: string
  icon: IconComponent
  path: string
  category?: string
}

const tabs: Tab[] = [
  { href: '/gioi-thieu', label: 'Trang chủ', icon: IconDashboard, path: '/gioi-thieu' },
  { href: '/khoa-hoc', label: 'Khóa học', icon: IconCourses, path: '/khoa-hoc' },
  {
    href: '/khoa-hoc?category=robot-iot',
    label: 'Bộ robot và IoT',
    icon: IconEngineering,
    path: '/khoa-hoc',
    category: 'robot-iot',
  },
  {
    href: '/khoa-hoc?category=lap-trinh',
    label: 'Phần mềm lập trình',
    icon: IconAI,
    path: '/khoa-hoc',
    category: 'lap-trinh',
  },
  { href: '/lop-hoc', label: 'Lớp học', icon: IconSchedule, path: '/lop-hoc' },
  { href: '/tin-tuc', label: 'Tin tức', icon: IconAssignments, path: '/tin-tuc' },
]

export default function MainNav() {
  const pathname = usePathname()
  const category = useSearchParams().get('category')

  function isActive(tab: Tab): boolean {
    if (pathname !== tab.path) return false
    return (tab.category ?? null) === category
  }

  return (
    <>
      {tabs.map((tab) => (
        <Link
          key={tab.label}
          href={tab.href}
          className={`nav-link ${isActive(tab) ? 'active' : ''}`}
        >
          <tab.icon size={22} />
          {tab.label}
        </Link>
      ))}
    </>
  )
}