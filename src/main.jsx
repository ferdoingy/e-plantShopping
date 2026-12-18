import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import store from './store.js'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Provider le da acceso a la tienda de Redux a todos los componentes dentro de App */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
)

// 「FerV」
