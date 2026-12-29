import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Exercises from './pages/Exercises.jsx'
import Log from './pages/Log.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import { createBrowserRouter, RouterProvider} from "react-router"

const router = createBrowserRouter([
  {path:"/", element: <App />},
  {path:"/exercises", element: <Exercises />},
  {path:"/log", element: <Log />},
  {path:"/login", element: <Login />},
  {path:"/login/register", element: <Register />}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
