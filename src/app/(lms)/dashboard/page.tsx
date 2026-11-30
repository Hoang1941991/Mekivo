import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Tổng quan học tập',
}

export default function DashboardPage() {
  return (
    <div className="dashboard-page">
      <h1>Tổng quan học tập</h1>
      <p>Chào mừng bạn quay trở lại Mekivo Academy!</p>

      <div className="dashboard-placeholder">
        <h2>Bạn chưa ghi danh khóa học nào</h2>
        <p>Chọn một khóa học phù hợp để bắt đầu.</p>
        <button type="button">Xem danh mục</button>
      </div>
    </div>
  )
}