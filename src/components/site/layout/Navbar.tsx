"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import Apearix from "../../common/Apearix";

interface NavItem {
  name: string;
  href: string;
  desc?: string;
}

const navigation = {
  company: [
    {
      name: "About Us",
      href: "/about",
      desc: "Our mission, vision, and the engineering standards driving Apearix.",
    },
    {
      name: "Portfolio",
      href: "/portfolio",
      desc: "Production web apps, client platforms, and real-world case studies.",
    },
    {
      name: "Careers",
      href: "/careers",
      desc: "Join our core team and build high-impact digital systems.",
    },
    {
      name: "Contact Us",
      href: "/contact",
      desc: "Discuss your project scope, custom stacks, and technical partnerships.",
    },
  ],
  services: [
    {
      name: "Explore Our Services",
      href: "/services",
      desc: "Discover our full range of services and technical expertise",
    },
    {
      name: "UI/UX Design",
      href: "/services/ui-ux-design",
      desc: "User research, wireframing & intuitive interface design",
    },
    {
      name: "Web Development",
      href: "/services/web-development",
      desc: "Modern, fast & responsive websites and web apps",
    },
    {
      name: "SaaS Development",
      href: "/services/saas-development",
      desc: "Scalable multi-tenant cloud applications & MVP builds",
    },
    {
      name: "Mobile App Dev.",
      href: "/services/mobile-app-development",
      desc: "Cross-platform iOS & Android mobile applications",
    },
    {
      name: "AI Automation",
      href: "/services/ai-automation",
      desc: "Workflow automation, LLM integration & smart bots",
    },
  ],
  directLinks: [
    {
      name: "Blogs",
      href: "/blogs",
    },
    {
      name: "About",
      href: "/about",
    },
  ],
} as const;

const mobileSections = [
  { title: "Company", items: navigation.company },
  { title: "Services", items: navigation.services },
] as const;

interface DesktopDropdownProps {
  title: string;
  id: string;
  items: readonly NavItem[];
  isOpen: boolean;
  isRouteActive: boolean;
  onOpen: (id: string) => void;
  onClose: () => void;
}

function DesktopDropdown({
  title,
  id,
  items,
  isOpen,
  isRouteActive,
  onOpen,
  onClose,
}: DesktopDropdownProps) {
  return (
    <div
      className="relative py-2"
      onMouseEnter={() => onOpen(id)}
      onMouseLeave={onClose}
      onFocus={() => onOpen(id)}
    >
      <button
        type="button"
        className={`flex items-center gap-1 transition-colors ${isRouteActive || isOpen ? "text-black" : "hover:text-black"
          }`}
        aria-expanded={isOpen}
        aria-haspopup="menu"
      >
        {title}
        <ChevronDown
          className={`w-4 h-4 transition-transform duration-200 will-change-transform ${isOpen ? "rotate-180" : ""
            }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 pt-0">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8, transition: { duration: 0.1 } }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-[320px] bg-white border border-black/5 shadow-xl rounded-2xl p-3 flex flex-col will-change-[transform,opacity]"
              role="menu"
            >
              {items.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  role="menuitem"
                  className="group p-3 rounded-xl hover:bg-surface-alt transition-colors duration-150"
                  onClick={onClose}
                >
                  <div className="font-medium text-heading group-hover:text-primary transition-colors duration-150">
                    {link.name}
                  </div>
                  {link.desc && (
                    <div className="text-xs text-muted mt-0.5">{link.desc}</div>
                  )}
                </Link>
              ))}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const pathname = usePathname();

  // Lightweight passive scroll listener with boolean state deduplication
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard Accessibility: Close active overlays on Escape
  useEffect(() => {
    if (!activeDropdown && !mobileMenuOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [activeDropdown, mobileMenuOpen]);

  // Lock page scroll while mobile menu is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const handleOpenDropdown = useCallback((id: string) => {
    setActiveDropdown(id);
  }, []);

  const handleCloseDropdown = useCallback(() => {
    setActiveDropdown(null);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const isActive = (path: string) => Boolean(pathname?.startsWith(path));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding,box-shadow] duration-200 will-change-[background-color,padding] ${isScrolled
        ? "bg-white/80 backdrop-blur-md border-b border-stone-200 shadow-xs"
        : "bg-transparent border-b border-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto py-3 px-4 sm:px-6 2xl:px-0 flex justify-between items-center">
        {/* Apearix Logo */}
        <Link
          href="/"
          className="group z-50 leading-none outline-none focus:outline-none focus-visible:outline-none"
          onClick={closeMobileMenu}
        >
          <Apearix />
        </Link>

        {/* --- Desktop Navigation --- */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <DesktopDropdown
            title="Company"
            id="company"
            items={navigation.company}
            isOpen={activeDropdown === "company"}
            isRouteActive={isActive("/company")}
            onOpen={handleOpenDropdown}
            onClose={handleCloseDropdown}
          />
          <DesktopDropdown
            title="Services"
            id="services"
            items={navigation.services}
            isOpen={activeDropdown === "services"}
            isRouteActive={isActive("/services")}
            onOpen={handleOpenDropdown}
            onClose={handleCloseDropdown}
          />

          {navigation.directLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`py-2 transition-colors duration-200 ${isActive(link.href) ? "text-primary" : "hover:text-black"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* --- Desktop CTA & Mobile Toggle --- */}
        <div className="flex items-center z-50">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-200 group"
          >
            Let&apos;s Talk
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 will-change-transform" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden text-heading focus-visible:outline-none cursor-pointer"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* --- Mobile Menu Drawer --- */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-full left-0 right-0 bg-white border-y border-border px-6 py-6 overflow-y-auto overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch] max-h-[calc(100dvh-4.5rem)] shadow-xl md:hidden z-60 will-change-[transform,opacity]"
          >
            <div className="flex flex-col space-y-6 text-heading text-base font-medium">
              {/* Mobile Dropdown Sections */}
              {mobileSections.map((section) => (
                <div
                  key={section.title}
                  className="border-b border-border-subtle pb-4"
                >
                  <p className="text-sm font-semibold uppercase text-muted mb-4 tracking-wider">
                    {section.title}
                  </p>
                  <div className="flex flex-col space-y-4 pl-2">
                    {section.items.map((link) => (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={closeMobileMenu}
                        className="text-sm hover:text-primary transition-colors duration-150"
                      >
                        {link.name}
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              {/* Mobile Direct Links */}
              {navigation.directLinks.length > 0 && (
                <div className="flex flex-col space-y-4 pt-2">
                  {navigation.directLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className="hover:text-primary transition-colors duration-150"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
              )}

              {/* Mobile CTA */}
              <div className="pt-4 pb-2">
                <Link
                  href="/contact"
                  onClick={closeMobileMenu}
                  className="flex items-center justify-center gap-2 w-full bg-primary text-white text-sm font-medium px-5 py-3.5 rounded-xl transition-transform duration-150 active:scale-[0.98]"
                >
                  Let&apos;s Talk
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}