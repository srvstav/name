import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import Back from './BackPage';

// Build-time only: the page as HTML, so it paints before any JavaScript arrives (see scripts/prerender.mjs).
export const render = () => renderToString(<StrictMode><App /></StrictMode>);
export const renderBack = () => renderToString(<StrictMode><Back /></StrictMode>);
