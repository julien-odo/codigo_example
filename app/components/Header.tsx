import { Link, useMatches } from "react-router";

export function Header() {
  const matches = useMatches();
  const isHome = matches.some((match) => match.pathname === "/");

  return (
    <header className="text-gray-600 body-font">
      <div className="container mx-auto flex flex-wrap p-5 flex-col md:flex-row items-center">
        <Link
          to="/"
          className="flex title-font font-medium items-center text-gray-900 mb-4 md:mb-0"
        >
          <span className="ml-3 text-xl">Counter DApp</span>
        </Link>
        <nav className="md:ml-auto flex flex-wrap items-center text-base justify-center">
          <Link
            to="/"
            className={`mr-5 hover:text-gray-900 ${isHome ? "text-blue-500" : ""}`}
          >
            Home
          </Link>
          <Link
            to="/counter"
            className="mr-5 hover:text-gray-900"
          >
            Counter
          </Link>
        </nav>
      </div>
    </header>
  );
}