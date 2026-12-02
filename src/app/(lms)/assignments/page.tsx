import type { Metadata } from 'next'

import { RobotHead } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Bài tập',
}

export default function AssignmentsPage() {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={96} />
      </div>
      <h1>Bài tập</h1>
      <p>Danh sách bài tập sẽ hiện ở đây.</p>
    </section>
  )
}