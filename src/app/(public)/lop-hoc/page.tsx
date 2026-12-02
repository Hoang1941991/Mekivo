import type { Metadata } from 'next'

import { RobotHead } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Lớp học',
}

export default function PublicClassroomPage() {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={96} />
      </div>
      <h1>Lớp học</h1>
      <p>Danh sách lớp học sẽ hiện ở đây.</p>
    </section>
  )
}