import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Mail, MapPin, Menu, MessageCircle, Phone, Send, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

const SERVICE_LINKS = [
  { label: 'Solar Systems', path: '/solar-systems' },
  { label: 'Water Solutions', path: '/water-solutions' },
  { label: 'Engineering & Consultancy', path: '/engineering-consultancy' },
  { label: 'Installation & Support', path: '/installation-support' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-[#193829] font-semibold underline decoration-[#9DF01B] decoration-2 underline-offset-4' : 'text-[#5B6560] hover:text-[#193829]'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Utility Bar (Deep Forest Green + Slanted Electric Lime Right Wedge) */}
      <div className="hidden bg-[#193829] text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex flex-wrap items-center gap-6 py-2 text-xs text-slate-200">
            <a href={COMPANY_INFO.phoneHref} className="flex items-center gap-1.5 hover:text-[#9DF01B]">
              <Phone className="h-3.5 w-3.5 text-[#9DF01B]" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
            <a href={`mailto:${COMPANY_INFO.email}`} className="flex items-center gap-1.5 hover:text-[#9DF01B]">
              <Mail className="h-3.5 w-3.5 text-[#9DF01B]" />
              <span>{COMPANY_INFO.email}</span>
            </a>
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#9DF01B]" />
              <span>{COMPANY_INFO.address}</span>
            </span>
          </div>

          <div
            className="flex items-center gap-2 bg-[#9DF01B] py-1.5 pl-8 pr-4 text-[#16201B]"
            style={{ clipPath: 'polygon(14px 0, 100% 0, 100% 100%, 0 100%)' }}
          >
            <a
              href={COMPANY_INFO.phoneHref}
              aria-label="Call MOA"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#193829] text-white transition-transform hover:scale-105"
            >
              <Phone className="h-3 w-3" />
            </a>
            <a
              href={COMPANY_INFO.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#193829] text-white transition-transform hover:scale-105"
            >
              <MessageCircle className="h-3 w-3" />
            </a>
            <a
              href={COMPANY_INFO.telegram}
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#193829] text-white transition-transform hover:scale-105"
            >
              <Send className="h-3 w-3" />
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              aria-label="Email"
              className="flex h-6 w-6 items-center justify-center rounded-full bg-[#193829] text-white transition-transform hover:scale-105"
            >
              <Mail className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          {/* Brand Logo with Overlapping Lime/Green Circles */}
          <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
            <div className="relative flex h-9 w-11 items-center">
              <span className="h-7 w-7 rounded-full bg-[#9DF01B]" />
              <span className="-ml-3 h-7 w-7 rounded-full bg-[#193829] flex items-center justify-center text-[10px] font-bold text-[#9DF01B]">
                M
              </span>
            </div>
            <div className="leading-tight">
              <span className="font-heading block text-base font-extrabold tracking-tight text-[#16201B]">
                MOA Electromechanical
              </span>
              <span className="block text-[11px] font-medium text-[#5B6560]">
                Solar · Water · Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-7 lg:flex">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((v) => !v)}
                className="flex items-center gap-1 text-sm font-medium text-[#5B6560] transition-colors hover:text-[#193829]"
              >
                Services <ChevronDown className="h-4 w-4 text-[#193829]" />
              </button>
              {servicesOpen && (
                <div className="absolute left-0 top-full w-64 pt-3">
                  <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                    {SERVICE_LINKS.map((item) => (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        onClick={() => setServicesOpen(false)}
                        className={({ isActive }) =>
                          `block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[#193829] text-[#9DF01B]'
                              : 'text-[#16201B] hover:bg-[#F4F6F5]'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/who-we-serve" className={navLinkClass}>
              Who We Serve
            </NavLink>
            <NavLink to="/projects" className={navLinkClass}>
              Projects
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>

            <Link
              to="/contact"
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-[#193829] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#214634]"
            >
              Request a Site Survey
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#193829] lg:hidden"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white px-6 py-5 lg:hidden">
          <div className="flex flex-col space-y-3">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              About Us
            </NavLink>
            <div className="space-y-2 border-l-2 border-[#9DF01B] pl-3 py-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#5B6560]">
                Services
              </div>
              {SERVICE_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `block text-sm ${isActive ? 'font-semibold text-[#193829]' : 'text-[#5B6560]'}`
                  }
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <NavLink to="/who-we-serve" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Who We Serve
            </NavLink>
            <NavLink to="/projects" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Projects
            </NavLink>
            <NavLink to="/contact" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Contact / Request a Quote
            </NavLink>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#193829] px-5 py-3 text-xs font-semibold text-white"
            >
              Request a Site Survey →
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
