import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import AssistantFab from '../components/sections/AssistantFab';
import { useT } from '../i18n';
import { scrollToId } from '../utils/scroll';

export default function PublicLayout() {
  const t = useT();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) setTimeout(() => scrollToId(hash.slice(1)), 60);
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="w w-skip">{t.common.skip}</a>
      <Navbar />
      <main id="main"><Outlet /></main>
      <Footer />
      <AssistantFab />
    </>
  );
}
