"use client";

import Link from 'next/link';
import { Logo } from '@/components/icons';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Logo className="h-8 w-auto" />
            </Link>
            <p className="text-sm text-muted-foreground">
              Connecting volunteers with opportunities that matter.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Navigate</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/#events" className="text-sm hover:text-civic-blue">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/#organizations" className="text-sm hover:text-civic-blue">
                  Organizations
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-civic-blue">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-civic-blue">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">For Volunteers</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/signup" className="text-sm hover:text-civic-blue">
                  Create Account
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-civic-blue">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-civic-blue">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-4">For Organizations</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#" className="text-sm hover:text-civic-blue">
                  Post an Event
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-civic-blue">
                  Pricing
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm hover:text-civic-blue">
                  Partnerships
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {isClient ? year : year} VolConn. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
