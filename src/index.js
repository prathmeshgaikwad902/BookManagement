import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter } from 'react-router-dom';
import AppRouter from './AppRouter';
import reportWebVitals from './reportWebVitals';
import AuthProvider from './AuthContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AuthProvider>
  <BrowserRouter>
    <AppRouter />
  </BrowserRouter>
</AuthProvider>

);

reportWebVitals();
