import Link from 'next/link'

export default function NotFound() {
  return (
    <section style={{ padding: '64px 5%', textAlign: 'center' }}>
      <h1>404 - Không tìm thấy trang</h1>
      <p>Đường dẫn bạn truy cập không tồn tại.</p>
      <p>
        <Link href="/gioi-thieu">← Về trang chủ</Link>
      </p>
    </section>
  )
}