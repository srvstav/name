import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import './styles.css';
import './styles.motion.css';

// The HTML arrives pre-rendered (scripts/prerender.mjs); React attaches to it. In dev the root is empty.
const root = document.getElementById('root')!;
const app = <StrictMode><App /></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
