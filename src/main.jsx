import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import ShowFormProvider from './contexts/ShowFormContext';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ShowFormProvider>
      <App />
    </ShowFormProvider>
  </StrictMode>,
);
