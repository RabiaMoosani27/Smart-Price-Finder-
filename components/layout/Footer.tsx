import Link from 'next/link';

export function Footer() {
  return (
    <footer className="mt-20 border-t border-white/10 bg-black/20">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 md:flex-row md:justify-between">
        <div>
          <p className="gradient-text text-lg font-bold">PriceHunt PK</p>
          <p className="mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
            Compare prices across Pakistani and global marketplaces with live
            charts, alerts, and AI shopping help.
          </p>
        </div>
        <div className="flex flex-wrap gap-8 text-sm">
          <div className="space-y-2">
            <p className="font-semibold text-white">Explore</p>
            <ul className="space-y-1 text-[var(--text-secondary)]">
              <li>
                <Link href="/search?q=iPhone%2015%20Pro" className="hover:text-white">
                  Search
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-white">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link href="/alerts" className="hover:text-white">
                  Alerts
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-white">Account</p>
            <ul className="space-y-1 text-[var(--text-secondary)]">
              <li>
                <Link href="/profile" className="hover:text-white">
                  Profile / Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/5 py-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} PriceHunt PK · Demo data when API keys are
        missing
      </div>
    </footer>
  );
}
