import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <i className="ri-trophy-line text-white text-xl"></i>
            </div>
            <div className="font-['Pacifico'] text-2xl text-blue-600">
              Perfect Game Registration
            </div>
          </div>

          <nav className="flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Home
            </Link>
            <Link href="/tournaments" className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Tournaments
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 cursor-pointer">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
