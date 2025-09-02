import { useContext } from 'react';

import { ShowFormContext } from '../contexts/ShowFormContext';

export function useShowForm() {
  const contexts = useContext(ShowFormContext);

  if (!contexts) {
    throw new Error('Context should be used within ShowFormProvider');
  }

  return contexts;
}
