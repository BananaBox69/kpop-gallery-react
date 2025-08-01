import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.tsx'
// No longer need to import BasketProvider

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        {/* The BasketProvider wrapper is now removed */}
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
)