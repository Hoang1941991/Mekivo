import type { Metadata } from 'next'
import { Suspense } from 'react'

import { RobotHead } from '@/components/common/Icons'

export const metadata: Metadata = {
  title: 'Khóa học',
}

const categoryNames: Record<string, string> = {
  'robot-iot': 'Bộ robot và IoT',
  'lap-trinh': 'Phần mềm lập trình',
}

type SearchParams = Promise<{ category?: string }>

async function CourseHeading({ searchParams }: { searchParams: SearchParams }) {
  const { category } = await searchParams
  const categoryName = category ? categoryNames[category] : undefined

  return <h1>{categoryName ?? 'Khóa học'}</h1>
}

export default function CoursesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={96} />
      </div>
      <Suspense fallback={<h1>Khóa học</h1>}>
        <CourseHeading searchParams={searchParams} />
      </Suspense>
      <p>Danh sách khóa học sẽ hiện ở đây.</p>
    </section>
  )
}