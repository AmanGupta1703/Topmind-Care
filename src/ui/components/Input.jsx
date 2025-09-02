function Input({ labelText, type = 'text', name, placeholder }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-stone-800" htmlFor={name}>
        {labelText}
      </label>
      <input
        className="rounded-full border-2 border-stone-200 px-4 py-2 text-sm text-stone-800 transition-all placeholder:text-stone-500 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:outline-none"
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
      />
    </div>
  );
}

export default Input;
