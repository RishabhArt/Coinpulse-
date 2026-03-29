'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import SearchDropdown from '@/components/SearchModal';

const Header = () => {
  const pathname = usePathname();

  // Only show search on home page
  const isHomePage = pathname === '/';

  return (
    <header>
      <div className="main-container inner">
        <Link href="/">
          <Image src="/logo.svg" alt="CoinPulse logo" width={132} height={40} />
        </Link>

        <nav>
          <Link
            href="/"
            className={cn('nav-link', {
              'is-active': pathname === '/',
              'is-home': true,
            })}
          >
            Home
          </Link>

          {isHomePage && <SearchDropdown />}

          <Link
            href="/coins"
            className={cn('nav-link', {
              'is-active': pathname === '/coins',
            })}
          >
            All Coins
          </Link>

          <Link
            href="/ai-coach"
            className={cn('nav-link', {
              'is-active': pathname === '/ai-coach',
            })}
          >
            AI Coach
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
