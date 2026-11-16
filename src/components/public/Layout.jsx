
import { Outlet } from 'react-router-dom';

import Header from './Header';
import Footer from './PublicFooter';

export default function Layout() {
  return (
    <div className="site-shell">

      {/* Phần đầu website */}
      <Header />

      {/* Nội dung thay đổi theo từng trang */}
      <main className="page-content">
        <Outlet />
      </main>

      {/* Phần cuối website */}
      <Footer />

    </div>
  );
}
