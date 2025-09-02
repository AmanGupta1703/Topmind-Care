import { useShowForm } from '../../hooks/useShowForm';
import { Button, NavItem } from '..';
import { navigation } from '../../utils';

function Header() {
  const { onToggleFormState } = useShowForm();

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
          <ul className="flex flex-wrap items-center gap-4 lg:gap-6">
            {navigation.map((item) => (
              <NavItem key={item.id} {...item} />
            ))}

            <li>
              <Button onClick={onToggleFormState} type="primary">
                Start free
              </Button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
