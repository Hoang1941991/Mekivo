'use client'

import Link from 'next/link'
import { usePathname, useSearchParams } from 'next/navigation'

type Tab = {
  href: string
  label: string
  path: string
  category?: string
}

const tabs: Tab[] = [
  { href: '/gioi-thieu', label: 'Trang chủ', path: '/gioi-thieu' },
  { href: '/khoa-hoc', label: 'Khóa học', path: '/khoa-hoc' },
  {
    href: '/khoa-hoc?category=robot-iot',
    label: 'Bộ robot và IoT',
    path: '/khoa-hoc',
    category: 'robot-iot',
  },
  {
    href: '/khoa-hoc?category=lap-trinh',
    label: 'Phần mềm lập trình',
    path: '/khoa-hoc',
    category: 'lap-trinh',
  },
  { href: '/lop-hoc', label: 'Lớp học', path: '/lop-hoc' },
  { href: '/tin-tuc', label: 'Tin tức', path: '/tin-tuc' },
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
          {tab.label}
        </Link>
      ))}
    </>
  )
}