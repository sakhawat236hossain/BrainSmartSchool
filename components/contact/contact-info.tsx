'use client';

import { Reveal } from '@/components/shared/reveal';
import { siteConfig } from '@/data/site';
import { MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Youtube, Linkedin } from 'lucide-react';

const socialLinks = [
  { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
  { icon: Twitter, href: siteConfig.social.twitter, label: 'Twitter' },
  { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
  { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
  { icon: Linkedin, href: siteConfig.social.linkedin, label: 'LinkedIn' },
];

const contactItems = [
  { icon: MapPin, label: 'Address', value: siteConfig.address },
  { icon: Phone, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone}` },
  { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Clock, label: 'Office Hours', value: siteConfig.hours },
];

export function ContactInfo() {
  return (
    <Reveal delay={0.1}>
      <div className="space-y-6">
        {/* Info card */}
        <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm md:p-8">
          <h2 className="font-heading text-2xl font-bold text-navy-800">Get in touch</h2>
          <p className="mt-2 text-sm text-navy-600">
            We are here to answer any questions you may have. Reach out through any of the channels below.
          </p>

          <ul className="mt-6 space-y-5">
            {contactItems.map((item) => (
              <li key={item.label} className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-800">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="mt-0.5 block text-sm text-navy-700 transition-colors hover:text-navy-900">
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm text-navy-700">{item.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Social links */}
          <div className="mt-7 border-t border-navy-100 pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">Follow Us</p>
            <div className="mt-3 flex gap-2">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-50 text-navy-700 transition-all duration-300 hover:bg-gold-500 hover:text-navy-900"
                >
                  <s.icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="overflow-hidden rounded-2xl border border-navy-100 shadow-sm">
          <iframe
            title="BrainSmart School location map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3051.5!2d-89.6440!3d39.7817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMznCsDQ2JzU0LjAiTiA4OcKwMzgnMzguNCJX!5e0!3m2!1sen!2sus!4v1700000000000"
            width="100%"
            height="320"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Reveal>
  );
}
