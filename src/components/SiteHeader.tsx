import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Menu, Phone, X } from 'lucide-react';
import { navItems, site } from '../data/site';
import { useActiveSection } from '../hooks/useActiveSection';
import { Logo } from './Logo';

const sectionIds = navItems.map((item) => item.href.split('#')[1]);

/**
 * The header is always a light cream bar, exactly like the printed brand
 * stationery — the red mark sits straight on it, never inside a white box.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    pathname === '/' && activeSection === href.split('#')[1];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-bone/94 backdrop-blur-xl transition-[box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'border-ink/10 shadow-[0_18px_40px_-32px_rgba(27,36,44,0.5)]'
          : 'border-ink/5'
      }`}
    >
      <div
        className={`container-stone relative flex items-center justify-between gap-4 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? 'h-[4.5rem]' : 'h-20'
        }`}
      >
        <Link
          to="/"
          aria-label="سنگبری فروردین — صفحه اصلی"
          className="shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
        >
          <Logo />
        </Link>

        <nav
          aria-label="منوی اصلی"
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 lg:flex"
        >
          {navItems.map((navItem) => {
            const active = isActive(navItem.href);
            return (
              <Link
                key={navItem.href}
                to={navItem.href}
                aria-current={active ? 'page' : undefined}
                className={`group relative px-4 py-2.5 text-[0.9rem] font-medium transition-[color,transform] duration-300 hover:-translate-y-0.5 ${
                  active ? 'text-brand' : 'text-ink/75 hover:text-ink'
                }`}
              >
                {navItem.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-4 -bottom-0.5 h-px origin-center bg-brand transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/#quote"
            className="btn btn-brand h-11 px-3.5 text-[0.8rem] sm:px-5 sm:text-[0.85rem]"
          >
            <span className="sm:hidden">استعلام</span>
            <span className="hidden sm:inline">استعلام قیمت</span>
            <ArrowLeft className="hidden size-4 sm:block" strokeWidth={2} />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="باز کردن منو"
            aria-expanded={menuOpen}
            className="inline-flex size-11 items-center justify-center rounded-[2px] border border-ink/15 text-ink transition-colors duration-300 hover:border-brand hover:text-brand active:translate-y-px lg:hidden"
          >
            <Menu className="size-5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-bone" />
            <motion.div
              className="relative flex h-full flex-col"
              initial={{ y: -10, opacity: 0, rotateX: 8 }}
              animate={{ y: 0, opacity: 1, rotateX: 0 }}
              exit={{ y: -10, opacity: 0, rotateX: 8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 900, transformOrigin: 'top center' }}
            >
              <div className="container-stone flex h-20 items-center justify-between">
                <Logo />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="بستن منو"
                  className="inline-flex size-11 items-center justify-center rounded-[2px] border border-ink/15 text-ink transition-colors hover:border-brand hover:text-brand active:translate-y-px"
                >
                  <X className="size-5" strokeWidth={1.6} />
                </button>
              </div>

              <nav
                aria-label="منوی موبایل"
                className="container-stone mt-4 flex flex-1 flex-col overflow-y-auto"
              >
                {navItems.map((navItem) => {
                  const active = isActive(navItem.href);
                  return (
                    <Link
                      key={navItem.href}
                      to={navItem.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center justify-between border-b border-ink/10 py-4 text-lg font-semibold transition-[color,transform] duration-300 active:translate-y-px ${
                        active ? 'text-brand' : 'text-ink hover:text-brand'
                      }`}
                    >
                      {navItem.label}
                      <ArrowLeft
                        className={`size-4 ${active ? 'text-brand' : 'text-gold'}`}
                        strokeWidth={1.6}
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="container-stone pb-8 pt-6">
                <Link
                  to="/#quote"
                  onClick={() => setMenuOpen(false)}
                  className="btn btn-brand w-full"
                >
                  استعلام قیمت
                </Link>
                <a
                  href={site.phoneHref}
                  className="mt-4 flex items-center justify-center gap-2 text-sm text-ink/70"
                >
                  <Phone className="size-4 text-brand" strokeWidth={1.6} />
                  <span dir="ltr">{site.phoneLabel}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
