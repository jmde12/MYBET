import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-blue-800 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          MyBet
        </Link>
        <div className="space-x-4">
          <Link href="/sports" className="hover:text-gray-300">
            Sports
          </Link>
          <Link href="/live" className="hover:text-gray-300">
            Live
          </Link>
          <Link href="/account" className="hover:text-gray-300">
            Mon Compte
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;