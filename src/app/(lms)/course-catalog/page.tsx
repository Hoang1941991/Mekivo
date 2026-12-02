import type { Metadata } from 'next'

import { RobotHead } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Danh mục khóa học',
}

export default function CourseCatalogPage() {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={96} />
      </div>
      <h1>Danh mục khóa học</h1>
      <p>Danh mục các khóa học sẽ hiện ở đây.</p>
    </section>
  )
}