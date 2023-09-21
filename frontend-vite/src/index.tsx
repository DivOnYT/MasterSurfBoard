// @ts-ignore
import React, {StrictMode} from 'react';
// @ts-ignore
import ReactDOM from 'react-dom/client';
import './index.css';
import './Resources/types.ts'
import {BrowserRouter} from 'react-router-dom';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <StrictMode>
    <BrowserRouter>
        <App/>
    </BrowserRouter>
  </StrictMode>
);
