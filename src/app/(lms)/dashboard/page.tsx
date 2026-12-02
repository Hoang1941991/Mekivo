import type { Metadata } from 'next'
import Link from 'next/link'

import {
  IconAssignments,
  IconCourses,
  IconPath,
  IconSchedule,
  RobotHead,
} from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Tổng quan học tập',
}

const stats = [
  { label: 'Khóa học', value: '0', icon: IconCourses },
  { label: 'Bài tập cần làm', value: '0', icon: IconAssignments },
  { label: 'Buổi học sắp tới', value: '0', icon: IconSchedule },
  { label: 'Tiến độ', value: '0%', icon: IconPath },
]

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <h1>Tổng quan học tập</h1>
      <p>Chào mừng bạn quay trở lại STEM EDU!</p>

      <div className="dashboard-placeholder">
        <h2>Bạn chưa ghi danh khóa học nào</h2>
        <p>Chọn một khóa học phù hợp để cùng robot bắt đầu hành trình nhé.</p>
        <Link className="btn" href="/course-catalog">
          Xem danh mục
        </Link>
        <div className="dashboard-mascot">
          <RobotHead size={150} />
        </div>
      </div>

      <div className="dashboard-stats">
        {stats.map((s) => (
          <div className="stat-card" key={s.label}>
            <s.icon size={44} />
            <div>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
