
import { Outlet } from 'react-router-dom';

import '../../styles/public.css';
import Header from './Header';
import Footer from './Footer';

export default function Layout() {
  return (
    <div className="public-layout">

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
