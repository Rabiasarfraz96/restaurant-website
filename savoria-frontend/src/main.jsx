import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0F0E0C',
            color: '#fff',
            borderLeft: '4px solid #C9A84C',
            borderRadius: '12px',
            fontFamily: "'DM Sans', sans-serif",
          },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>
)
