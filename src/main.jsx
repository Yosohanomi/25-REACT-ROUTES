
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { BrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router'
import { router } from './routes/router'

createRoot(document.getElementById('root')).render(
  // <BrowserRouter>
  <RouterProvider router={router}>
    {/* <App/> */}
  </RouterProvider>
    
  // {/* </BrowserRouter> */}
)
