import { createContext, useState } from 'react';

const ShowFormContext = createContext();

function ShowFormProvider({ children }) {
  const [showForm, setShowForm] = useState(false);

  function onToggleFormState() {
    setShowForm((prev) => !prev);
  }

  return (
    <ShowFormContext.Provider value={{ showForm, onToggleFormState }}>
      {children}
    </ShowFormContext.Provider>
  );
}

export { ShowFormContext };
export default ShowFormProvider;
