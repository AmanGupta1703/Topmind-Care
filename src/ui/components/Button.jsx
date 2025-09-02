function Button({ type, onClick, children }) {
  const base =
    'inline-block cursor-pointer rounded-xl  text-sm font-medium tracking-wide text-indigo-50 capitalize transition-all duration-300 focus:ring-2 focus:ring-offset-2 focus:outline-none';

  const className = {
    primary: `${base} px-4 py-2 bg-indigo-500 hover:ring-indigo-500 focus:ring-indigo-500 lg:px-4.5 lg:py-2.5`,

    secondary: `${base} px-4 py-2 bg-green-500 hover:ring-green-500 focus:ring-green-500 lg:px-4.5 lg:py-2.5`,

    tertiary: `${base} border border-stone-300 py-1.5 text-indigo-500 hover:bg-indigo-500 hover:text-stone-200 focus:bg-indigo-500 focus:text-stone-200 focus:ring-2 focus:ring-indigo-500 lg:px-5 lg:py-2`,
  };

  if (onClick) {
    return (
      <button onClick={onClick} className={className[type]}>
        {children}
      </button>
    );
  }

  return <button className={className[type]}>{children}</button>;
}

export default Button;
