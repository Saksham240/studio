
"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Fragment } from 'react';
import { ChevronRight } from 'lucide-react';

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  const capitalize = (s: string) => {
    return s.charAt(0).toUpperCase() + s.slice(1).replace(/-/g, ' ');
  }

  const getHomeLink = () => {
    if (pathname === '/') {
        return (
            <li>
                <span className="font-medium text-foreground">
                    Home
                </span>
            </li>
        );
    }
    return (
        <li>
            <Link href="/" className="hover:text-foreground">
                Home
            </Link>
        </li>
    );
  }

  if (segments.length === 0) {
    return (
         <nav aria-label="Breadcrumb" className="hidden md:flex">
            <ol className="flex items-center gap-2 text-sm">
                <li>
                    <Link href="/" className="font-medium text-foreground">
                        Home
                    </Link>
                </li>
            </ol>
        </nav>
    )
  }

  return (
    <nav aria-label="Breadcrumb" className="hidden md:flex">
      <ol className="flex items-center gap-2 text-sm text-muted-foreground">
        {getHomeLink()}
        {segments.map((segment, index) => {
          const href = '/' + segments.slice(0, index + 1).join('/');
          const isLast = index === segments.length - 1;
          const isDashboard = segment === 'dashboard' && isLast;

          if (isDashboard) {
             return (
                <Fragment key={segment}>
                    <li>
                        <ChevronRight className="h-4 w-4" />
                    </li>
                    <li>
                        <span className="font-medium text-foreground">Dashboard</span>
                    </li>
                </Fragment>
            )
          }
          
          return (
            <Fragment key={segment}>
              <li>
                <ChevronRight className="h-4 w-4" />
              </li>
              <li>
                <Link
                  href={href}
                  className={
                    isLast
                      ? 'font-medium text-foreground'
                      : 'hover:text-foreground'
                  }
                  aria-current={isLast ? 'page' : undefined}
                >
                  {capitalize(segment)}
                </Link>
              </li>
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
