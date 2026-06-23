import React from 'react';
import { createRoot } from 'react-dom/client';
import CatalogApp from './CatalogApp';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<CatalogApp />);