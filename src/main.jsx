import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import App from './App.jsx';
import GamesProvider from './context/GamesProvider.jsx';
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <GamesProvider>
        <App />
      </GamesProvider>
    </BrowserRouter>
  </StrictMode>,
);
