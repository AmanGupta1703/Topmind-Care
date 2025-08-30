function NavItem({ id, href, label }) {
  return (
    <li className="text-sm font-medium tracking-wide text-indigo-500" key={id}>
      <a
        className="inline-block transition-all duration-300 hover:scale-105 hover:underline focus:scale-105 focus:underline focus:outline-none"
        href={href}>
        {label}
      </a>
    </li>
  );
}

export default NavItem;
