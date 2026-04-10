import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full p-4 bg-blue-700 text-white shadow-lg sticky top-0 z-50">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold tracking-tight hover:opacity-90 transition-opacity">
          Arduino<span className="text-blue-300">Infos</span>
        </Link>

        <ul className="flex gap-8 font-medium">
          <li>
            <Link href="/" className="hover:text-blue-300 transition-colors">
              Home
            </Link>
          </li>
          <li>
            <Link href="/sobre" className="hover:text-blue-300 transition-colors">
              Sobre
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}