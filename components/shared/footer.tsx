'use client';

import Link from 'next/link';
import { useState } from 'react';
import { GraduationCap, MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { navLinks, siteConfig } from '@/data/site';

const socialLinks = [
  { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
  { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
  { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
  { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
];

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="container-page py-14 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-navy-900">
                <GraduationCap className="h-6 w-6" />
              </span>
              <span className="font-heading text-lg font-bold text-white">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-navy-200">
              {siteConfig.description}
            </p>
            <div className="mt-5 flex gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-navy-200 transition-colors hover:bg-gold-500 hover:text-navy-900"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-navy-200 transition-colors hover:text-gold-400">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Contact</h3>
            <ul className="mt-4 space-y-3.5 text-sm text-navy-200">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a href={`tel:${siteConfig.phone}`} className="transition-colors hover:text-gold-400">{siteConfig.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <a href={`mailto:${siteConfig.email}`} className="transition-colors hover:text-gold-400">{siteConfig.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">Newsletter</h3>
            <p className="mt-4 text-sm text-navy-200">
              School news, events, and admissions updates in your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 space-y-2">
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-navy-800 border-navy-700 text-white placeholder:text-navy-300 focus-visible:ring-gold-500"
                  aria-label="Email address"
                />
                <Button type="submit" size="icon" className="bg-gold-500 text-navy-900 hover:bg-gold-400 shrink-0">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              {subscribed && (
                <p className="text-xs text-gold-400">Thanks for subscribing!</p>
              )}
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-navy-800">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-navy-300 md:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/" className="transition-colors hover:text-gold-400">Privacy Policy</Link>
            <Link href="/" className="transition-colors hover:text-gold-400">Terms of Use</Link>
            <Link href="/" className="transition-colors hover:text-gold-400">Accessibility</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
