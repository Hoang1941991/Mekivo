import type { Metadata } from 'next'

import { RobotHead } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Khóa học của tôi',
}

export default function MyCoursesPage() {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={96} wink />
      </div>
      <h1>Khóa học của tôi</h1>
      <p>Các khóa học bạn đã ghi danh sẽ hiện ở đây.</p>
    </section>
  )
}