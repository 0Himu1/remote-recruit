import Footer from './Footer.jsx';
import Navbar from './Navbar.jsx';
import ScrollToTop from '../ui/ScrollToTop.jsx';

export default function Layout({ children }) {
  return (
    <div id="top" className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
