import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Danh mục khóa học',
}

export default function CourseCatalogPage() {
  return (
    <section>
      <h1>Danh mục khóa học</h1>
      <p>Danh mục các khóa học sẽ hiện ở đây.</p>
    </section>
  )
}