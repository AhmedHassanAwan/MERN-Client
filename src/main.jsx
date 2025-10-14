
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from '../Layout.jsx'
import Register from './Pages/Register.jsx'
import Login from './Pages/Login.jsx'
import Dashboard from './Pages/Dashboard.jsx'


const router = createBrowserRouter([
  {
    path:"",
    element:<Layout/>,
    children:[
      {
        path:"/",
        element:<Register/>
      },
      {
        path:'/login',
        element:<Login/>
      },
      {
        path:"/dashboard",
        element:<Dashboard/>

      }

    ]
  }
])




createRoot(document.getElementById('root')).render(



  <RouterProvider router={router}/>

)
