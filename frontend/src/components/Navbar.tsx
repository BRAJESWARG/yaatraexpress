import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, User as UserIcon, LayoutDashboard, LogOut, ShieldCheck } from 'lucide-react';
import { Logo } from './Logo';
import { useAuth } from '@/context/AuthContext';

const links = [
  { to: '/experiences', label: 'Experiences' },
  { to: '/experiences?category=trekking', label: 'Trekking' },
  { to: '/experiences?category=wildlife', label: 'Wildlife' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenu(false);
  }, [location.pathname, location.search]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-white/10 bg-ink-950/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between sm:h-20">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.label}
              to={l.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive ? 'text-ember-300' : 'text-ink-200 hover:text-white'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="relative hidden lg:block">
              <button
                onClick={() => setMenu((m) => !m)}
                className="btn-ghost !px-4 !py-2 text-sm"
              >
                <UserIcon className="h-4 w-4" />
                {user.name.split(' ')[0]}
              </button>
              <AnimatePresence>
                {menu && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-52 overflow-hidden rounded-2xl border border-white/10 bg-ink-900 p-2 shadow-card"
                  >
                    <Link to="/dashboard" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-ink-100 hover:bg-white/5">
                      <LayoutDashboard className="h-4 w-4 text-ember-400" /> My trips
                    </Link>
                    {isAdmin && (
                      <Link to="/admin" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-ink-100 hover:bg-white/5">
                        <ShieldCheck className="h-4 w-4 text-forest-400" /> Admin panel
                      </Link>
                    )}
                    <button
                      onClick={() => {
                        logout();
                        navigate('/');
                      }}
                      className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-ink-100 hover:bg-white/5"
                    >
                      <LogOut className="h-4 w-4 text-ink-300" /> Sign out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link to="/login" className="btn-ghost hidden !px-4 !py-2 text-sm lg:inline-flex">
              Sign in
            </Link>
          )}

          <Link to="/experiences" className="btn-primary hidden !py-2.5 text-sm sm:inline-flex">
            Book an adventure
          </Link>

          <button
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="container-px flex flex-col gap-1 py-4">
              {links.map((l) => (
                <Link key={l.label} to={l.to} className="rounded-xl px-3 py-3 text-base font-medium text-ink-100 hover:bg-white/5">
                  {l.label}
                </Link>
              ))}
              <div className="my-2 h-px bg-white/10" />
              {user ? (
                <>
                  <Link to="/dashboard" className="rounded-xl px-3 py-3 text-base text-ink-100 hover:bg-white/5">My trips</Link>
                  {isAdmin && <Link to="/admin" className="rounded-xl px-3 py-3 text-base text-ink-100 hover:bg-white/5">Admin panel</Link>}
                  <button onClick={() => { logout(); navigate('/'); }} className="rounded-xl px-3 py-3 text-left text-base text-ink-100 hover:bg-white/5">Sign out</button>
                </>
              ) : (
                <Link to="/login" className="rounded-xl px-3 py-3 text-base text-ink-100 hover:bg-white/5">Sign in</Link>
              )}
              <Link to="/experiences" className="btn-primary mt-2">Book an adventure</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
