import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Image
          className="footer-logo"
          src="/images/logo-stemedu-notag.png"
          alt="STEM EDU"
          width={1264}
          height={482}
        />
        <div className="footer-text">
          <span className="footer-slogan">Khơi nguồn sáng tạo – Kiến tạo tương lai</span>
          <span>© 2026 STEM EDU · steamedu.vn</span>
          <span>📞 0123456789 · ✉️ hello@steamedu.vn</span>
        </div>
      </div>
    </footer>
  )
}
