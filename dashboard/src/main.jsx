import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Mantine v7 styles and provider
import { MantineProvider } from '@mantine/core'
import '@mantine/core/styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <MantineProvider defaultColorScheme="light">
      <App />
    </MantineProvider>
  </React.StrictMode>,
)
