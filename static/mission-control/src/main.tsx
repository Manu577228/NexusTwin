import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import './styles/global.css';
import './styles/obsidian.css';
import './styles/editorial.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('NexusTwin root element not found');
}

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>
);
