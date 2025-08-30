import { NavItem } from './';
import { navigation } from '../utils';

function Header() {
  return (
    <header className="border-b border-stone-200/50 px-3 py-3.5">
      <div className="flex flex-wrap items-center justify-between gap-4 lg:mx-auto lg:max-w-7xl">
        <span className="font-bold tracking-wider text-stone-800 capitalize lg:text-xl">
          <a
            className="transition-transform duration-300 hover:scale-105 hover:underline focus:scale-105 focus:underline focus:outline-none"
            href="/">
            Topmind care
          </a>
        </span>

        <nav>
          <ul className="flex flex-wrap items-center space-x-4 lg:space-x-6">
            {navigation.map((item) => (
              <NavItem key={item.id} {...item} />
            ))}

            <li>
              <button
                type="button"
                className="inline-block cursor-pointer rounded-xl bg-indigo-500 px-4 py-2 text-sm font-medium tracking-wide text-indigo-50 capitalize transition-all duration-300 hover:ring-2 hover:ring-indigo-500 hover:ring-offset-2 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none lg:px-4.5 lg:py-2.5">
                Start free
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
