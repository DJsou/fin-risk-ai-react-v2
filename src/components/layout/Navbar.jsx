import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Brand from '../art/Brand';
import LanguageSwitcher from './LanguageSwitcher';
import PagesMenu from './PagesMenu';
import useScrolled from '../../hooks/useScrolled';
import useScrollSpy from '../../hooks/useScrollSpy';
import { useT } from '../../i18n';
import { NAV_SECTIONS } from '../../data/navigation';
import { scrollToId } from '../../utils/scroll';

const IDS = NAV_SECTIONS.map((section) => section.id);

export default function Navbar() {
  const t = useT();
  const scrolledPage = useScrolled();
  const [pastHero, setPastHero] = useState(false);
  const active = useScrollSpy(IDS);

  const [open, setOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === '/';

  /* on the home page the bar is see-through while the hero image is behind it; it turns white only after the hero is gone */
  useEffect(() => {
    if (!onHome) return undefined;
    const check = () => {
      const hero = document.querySelector('.w-hero');
      const bar = document.querySelector('.w-nav');
      setPastHero(hero && bar ? hero.getBoundingClientRect().bottom <= bar.offsetHeight : window.scrollY > 24);
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => { window.removeEventListener('scroll', check); window.removeEventListener('resize', check); };
  }, [onHome]);
  const scrolled = onHome ? pastHero : scrolledPage;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const go = (id) => (event) => {
    event.preventDefault();
    setOpen(false);

    if (onHome) {
      scrollToId(id);
    } else {
      navigate('/');
      setTimeout(() => scrollToId(id), 120);
    }
  };

  return (
    <>
      <header className={`w w-nav w-nav--single-row${scrolled ? ' w-nav--solid' : ''}${onHome ? ' w-nav--over' : ''}${onHome && scrolledPage && !pastHero ? ' w-nav--glass' : ''}`}>
        <div className="w-wrap w-nav__bar">

          <Link
            to="/"
            className="w-nav__logo"
            onClick={go('top')}
            aria-label="Fin Risk AI"
          >
            <Brand />
          </Link>

          <nav className="w-nav__links" aria-label="Primary">
            {NAV_SECTIONS.map(({ id, key }) => (
              <a
                key={id}
                href={`${import.meta.env.BASE_URL}#${id}`}
                className="w-nav__link"
                onClick={go(id)}
                aria-current={
                  onHome && active === id ? 'true' : undefined
                }
              >
                {t.nav[key]}
              </a>
            ))}
          </nav>

          <div className="w-nav__actions">
            <PagesMenu />
            <LanguageSwitcher />

            <Link to="/login" className="w-nav__login">
              {t.common.login}
            </Link>

            <button
              type="button"
              className="w-nav__burger"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={t.nav.menu}
            >
              <Menu size={22} />
            </button>
          </div>

        </div>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="w w-sheet"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
        >
          <div className="w-wrap">

            <div className="w-sheet__top">
              <Brand tagline={false} />

              <button
                type="button"
                className="w-nav__burger"
                onClick={() => setOpen(false)}
                aria-label={t.common.close}
              >
                <X size={22} />
              </button>
            </div>

            <nav className="w-sheet__nav" aria-label="Primary">
              {NAV_SECTIONS.map(({ id, key }) => (
                <a
                  key={id}
                  href={`${import.meta.env.BASE_URL}#${id}`}
                  onClick={go(id)}
                  aria-current={
                    onHome && active === id ? 'true' : undefined
                  }
                >
                  {t.nav[key]}
                </a>
              ))}
            </nav>

            <PagesMenu
              flat
              onNavigate={() => setOpen(false)}
            />

            <div className="w-sheet__foot">
              <LanguageSwitcher />
              <Link
                to="/login"
                className="w-nav__mobile-login"
                onClick={() => setOpen(false)}
              >
                {t.common.login}
              </Link>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
