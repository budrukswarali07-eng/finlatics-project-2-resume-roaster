import React from 'react';
import Link from 'next/link';
import { useSession, signIn, signOut } from 'next-auth/react';
import { Flame } from 'lucide-react';

const Header = () => {
  const { data: session } = useSession();

  return (
    <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl text-white">
          <span className="p-1.5 rounded-lg bg-orange-500/10 text-orange-500">
            <Flame className="w-6 h-6" />
          </span>
          <span>
            Resume<span className="text-orange-500">Roaster</span>
          </span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/" className="text-sm text-zinc-400 hover:text-white transition">
            Home
          </Link>
          <Link href="/upload" className="text-sm text-zinc-400 hover:text-white transition">
            Roast Resume
          </Link>

          {session ? (
            <div className="flex items-center gap-3">
              <span className="text-xs text-zinc-400 hidden sm:inline">
                {session.user?.name || session.user?.email}
              </span>
              <button
                onClick={() => signOut()}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 transition"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn()}
              className="px-4 py-1.5 text-sm font-medium rounded-lg bg-orange-600 hover:bg-orange-500 text-white transition"
            >
              Sign In
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;