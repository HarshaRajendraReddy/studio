'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose
} from '@/components/ui/sheet';
import { Menu, Search } from 'lucide-react';
import { Input } from './ui/input';
import { cn } from '@/lib/utils';

export default function Header() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    if (pathname !== '/') return;

    const sections = ['events', 'organizations'];
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.3,
    };

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersect, observerOptions);

    sections.forEach(id => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, [pathname]);

  const navLinkClasses = (section: string) =>
    cn(
      'text-sm font-medium transition-colors hover:text-foreground',
      activeSection === section ? 'text-foreground' : 'text-muted-foreground'
    );

  return (
    <header className="bg-card shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo className="h-8 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link
            href="/#events"
            className={navLinkClasses('events')}
            onClick={() => setActiveSection('events')}
          >
            Events
          </Link>
          <Link
            href="/#organizations"
            className={navLinkClasses('organizations')}
            onClick={() => setActiveSection('organizations')}
          >
            Organizations
          </Link>
          <Link
            href="#"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden md:flex items-center gap-2">
            <Input
              type="search"
              placeholder="Search events..."
              className="h-9 w-48"
            />
            <Button variant="ghost" size="icon">
              <Search className="h-5 w-5" />
            </Button>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <Button variant="outline" asChild>
              <Link href="/events/create">Create Event</Link>
            </Button>
            <Button variant="ghost" asChild>
              <Link href="/login">Log In</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Sign Up</Link>
            </Button>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col h-full">
                <div className="p-6">
                  <Link href="/" className="flex items-center gap-2 mb-4">
                    <Logo className="h-8 w-auto" />
                  </Link>
                  <nav className="flex flex-col gap-4">
                    <SheetClose asChild><Link href="/#events" className="text-lg font-medium">Events</Link></SheetClose>
                    <SheetClose asChild><Link href="/#organizations" className="text-lg font-medium">Organizations</Link></SheetClose>
                    <SheetClose asChild><Link href="#" className="text-lg font-medium">About</Link></SheetClose>
                     <SheetClose asChild><Link href="/events/create" className="text-lg font-medium">Create Event</Link></SheetClose>
                  </nav>
                </div>
                <div className="border-t p-6 mt-auto flex flex-col gap-4">
                  <SheetClose asChild>
                    <Button variant="ghost" asChild className="w-full">
                        <Link href="/login">Log In</Link>
                    </Button>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button asChild className="w-full">
                        <Link href="/signup">Sign Up</Link>
                    </Button>
                  </SheetClose>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
