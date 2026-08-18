import Link from 'next/link';
import { GraduationCap, Home, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-navy-900 py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800" />
      <div className="relative container-page flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold-500 text-navy-900">
          <GraduationCap className="h-9 w-9" />
        </span>
        <h1 className="mt-6 font-heading text-6xl font-bold text-white md:text-7xl">404</h1>
        <p className="mt-3 text-xl font-semibold text-white">Page not found</p>
        <p className="mt-3 max-w-md text-navy-200">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild className="bg-gold-500 text-navy-900 hover:bg-gold-400">
            <Link href="/">
              <Home className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-navy-600 text-white hover:bg-navy-800">
            <Link href="/contact">
              <Mail className="mr-2 h-4 w-4" />
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
