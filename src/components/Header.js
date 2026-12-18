import Image from 'next/image';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full bg-white dark:bg-[#121212] border-b border-gray-200 dark:border-[#262626] sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <Image 
              src="/ofc-logo.svg" 
              alt="SongGift Logo" 
              width={120} 
              height={40}
              priority
              className="h-10 w-auto"
            />
          </Link>

          {/* Navigation - Future */}
          <nav className="hidden md:flex items-center space-x-6 font-[family-name:var(--font-inter)]">
            <Link 
              href="/" 
              className="text-gray-700 dark:text-[#C0C0C0] hover:text-black dark:hover:text-white transition-colors font-medium"
            >
              Home
            </Link>
            <Link 
              href="/admin/login" 
              className="text-gray-700 dark:text-[#C0C0C0] hover:text-black dark:hover:text-white transition-colors font-medium"
            >
              Staff Login
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
