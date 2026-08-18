'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, GraduationCap, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/shared/theme-toggle';
import { siteConfig } from '@/data/site';
import { cn } from '@/lib/utils';

type NavLink = { label: string; href: string };
type NavGroup = { label: string; items: NavLink[] };
type NavItem = NavLink | NavGroup;

const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', items: [{ label: 'Our Story', href: '/about' }, { label: 'Careers', href: '/careers' }] },
  { label: 'Academics', items: [{ label: 'Curriculum', href: '/academics' }, { label: 'Academic Calendar', href: '/academic-calendar' }] },
  { label: 'Admissions', items: [{ label: 'Process & Fees', href: '/admissions' }, { label: 'Apply Now', href: '/apply' }] },
  { label: 'Programs', href: '/programs' },
  { label: 'Community', items: [{ label: 'Faculty', href: '/faculty' }, { label: 'Gallery', href: '/gallery' }, { label: 'News & Events', href: '/news' }, { label: 'Alumni', href: '/alumni' }] },
  { label: 'Contact', href: '/contact' },
];

const isGroup = (item: NavItem): item is NavGroup => 'items' in item;

export function Navbar() {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenGroup(null);
    setMobileGroup(null);
  }, [pathname]);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setOpenGroup(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenGroup(null);
    };
    document.addEventListener('mousedown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href));
  const isGroupActive = (group: NavGroup) => group.items.some((item) => isActive(item.href));

  const moveFocus = (group: NavGroup, direction: 1 | -1) => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(`[data-menu-group="${group.label}"]`));
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    links[(current + direction + links.length) % links.length]?.focus();
  };

  return (
    <header className={cn('sticky top-0 z-50 w-full transition-all duration-300', scrolled ? 'bg-white/90 shadow-md shadow-navy-900/5 backdrop-blur-md' : 'bg-white/70 backdrop-blur-sm')}>
      <div className="container-page flex h-16 items-center justify-between md:h-20">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-800 text-gold-400 transition-transform group-hover:scale-105"><GraduationCap className="h-6 w-6" /></span>
          <span className="flex flex-col leading-none"><span className="font-heading text-lg font-bold text-navy-800">{siteConfig.name}</span><span className="text-[11px] uppercase tracking-[0.18em] text-gold-600">Est. {siteConfig.established}</span></span>
        </Link>

        <nav ref={navRef} className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            if (!isGroup(item)) {
              const active = isActive(item.href);
              return <Link key={item.href} href={item.href} className={cn('relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors', active ? 'text-navy-800' : 'text-navy-700/70 hover:text-navy-800')}>
                {item.label}<span className={cn('absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-gold-500 transition-transform duration-300', active ? 'scale-x-100' : 'scale-x-0')} />
              </Link>;
            }
            const open = openGroup === item.label;
            const active = isGroupActive(item);
            return <div key={item.label} className="relative" onMouseEnter={() => setOpenGroup(item.label)} onMouseLeave={() => setOpenGroup(null)}>
              <button type="button" aria-expanded={open} aria-haspopup="menu" onClick={() => setOpenGroup(open ? null : item.label)} onKeyDown={(event) => {
                if (event.key === 'ArrowDown') { event.preventDefault(); setOpenGroup(item.label); requestAnimationFrame(() => document.querySelector<HTMLAnchorElement>(`[data-menu-group="${item.label}"]`)?.focus()); }
              }} className={cn('relative flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors', active ? 'text-navy-800' : 'text-navy-700/70 hover:text-navy-800')}>
                {item.label}<ChevronDown className={cn('h-3.5 w-3.5 transition-transform duration-200', open && 'rotate-180')} /><span className={cn('absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-gold-500 transition-transform duration-300', active ? 'scale-x-100' : 'scale-x-0')} />
              </button>
              <AnimatePresence>{open && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18, ease: 'easeOut' }} role="menu" aria-label={`${item.label} menu`} className="absolute left-0 top-full z-50 mt-2 min-w-[190px] overflow-hidden rounded-xl border border-navy-100 bg-white p-1.5 shadow-xl shadow-navy-900/10">
                {item.items.map((child) => <Link key={child.href} href={child.href} role="menuitem" data-menu-group={item.label} onKeyDown={(event) => {
                  if (event.key === 'ArrowDown') { event.preventDefault(); moveFocus(item, 1); }
                  if (event.key === 'ArrowUp') { event.preventDefault(); moveFocus(item, -1); }
                  if (event.key === 'Escape') setOpenGroup(null);
                }} className={cn('block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors', isActive(child.href) ? 'bg-navy-50 text-navy-800' : 'text-navy-700 hover:bg-navy-50 hover:text-navy-800')}>{child.label}</Link>)}
              </motion.div>}</AnimatePresence>
            </div>;
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Button asChild variant="outline" className="border-navy-200 text-navy-800 hover:bg-navy-50"><Link href="/contact">Book a Tour</Link></Button>
          <Button asChild className="bg-gold-500 text-navy-900 shadow-sm hover:bg-gold-400"><Link href="/apply">Apply Now</Link></Button>
        </div>

        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild><Button variant="ghost" size="icon" className="text-navy-800 lg:hidden" aria-label="Open menu"><Menu className="h-6 w-6" /></Button></SheetTrigger>
          <SheetContent side="right" className="w-[300px] p-0 sm:w-[340px]">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between border-b border-navy-100 px-5 py-4"><span className="font-heading text-base font-bold text-navy-800">{siteConfig.name}</span><Button variant="ghost" size="icon" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X className="h-5 w-5" /></Button></div>
              <div className="flex items-center justify-between border-b border-navy-100 px-5 py-3">
                <span className="text-sm font-medium text-navy-700">Appearance</span>
                <ThemeToggle />
              </div>
              <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Mobile navigation">
                {navigation.map((item) => {
                  if (!isGroup(item)) return <Link key={item.href} href={item.href} className={cn('block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors', isActive(item.href) ? 'bg-navy-50 text-navy-800' : 'text-navy-700 hover:bg-navy-50/60')}>{item.label}</Link>;
                  const expanded = mobileGroup === item.label;
                  return <div key={item.label} className="mb-1">
                    <button type="button" onClick={() => setMobileGroup(expanded ? null : item.label)} aria-expanded={expanded} className={cn('flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors', isGroupActive(item) ? 'bg-navy-50 text-navy-800' : 'text-navy-700 hover:bg-navy-50/60')}>{item.label}<ChevronDown className={cn('h-4 w-4 transition-transform duration-200', expanded && 'rotate-180')} /></button>
                    <AnimatePresence initial={false}>{expanded && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden pl-3">
                      {item.items.map((child) => <Link key={child.href} href={child.href} className={cn('mt-1 block rounded-lg px-3 py-2 text-sm transition-colors', isActive(child.href) ? 'bg-navy-50 text-navy-800' : 'text-navy-600 hover:bg-navy-50 hover:text-navy-800')}>{child.label}</Link>)}
                    </motion.div>}</AnimatePresence>
                  </div>;
                })}
              </nav>
              <div className="space-y-2 border-t border-navy-100 p-4"><Button asChild variant="outline" className="w-full border-navy-200 text-navy-800"><Link href="/contact">Book a Tour</Link></Button><Button asChild className="w-full bg-gold-500 text-navy-900 hover:bg-gold-400"><Link href="/apply">Apply Now</Link></Button></div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
