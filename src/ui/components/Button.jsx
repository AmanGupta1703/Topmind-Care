function Button({ type, children }) {
  const base =
    'inline-block cursor-pointer rounded-xl px-4 py-2 text-sm font-medium tracking-wide text-indigo-50 capitalize transition-all duration-300 hover:ring-2 hover:ring-offset-2 focus:ring-2 focus:ring-offset-2 focus:outline-none lg:px-4.5 lg:py-2.5';

  const className = {
    primary: `${base} bg-indigo-500 hover:ring-indigo-500 focus:ring-indigo-500`,
    secondary: `${base} bg-green-500 hover:ring-green-500 focus:ring-green-500`,
  };

  return <button className={className[type]}>{children}</button>;
}

export default Button;
