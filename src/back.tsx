import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import Back from './BackPage';
import './styles.css';

// Pre-rendered like the home page, so search engines and AI assistants read the words without running JavaScript.
document.body.style.background = 'var(--color-paper)';
const root = document.getElementById('root')!;
const page = <StrictMode><Back /></StrictMode>;
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
