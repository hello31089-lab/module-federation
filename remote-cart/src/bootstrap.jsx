import React from 'react';
import { createRoot } from 'react-dom/client';
import CartApp from './CartApp';

const container = document.getElementById('root');
const root = createRoot(container);
root.render(<CartApp />);