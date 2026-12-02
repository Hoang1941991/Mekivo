import Link from 'next/link'

import { RobotHead } from '@/components/common/Icons'

export default function NotFound() {
  return (
    <section className="page-simple">
      <div className="mascot-box">
        <RobotHead size={110} wink />
      </div>
      <h1>404 - Không tìm thấy trang</h1>
      <p>Robot đã tìm khắp nơi nhưng đường dẫn này không tồn tại.</p>
      <p>
        <Link className="btn btn-primary" href="/gioi-thieu">
          ← Về trang chủ
        </Link>
      </p>
    </section>
  )
}
