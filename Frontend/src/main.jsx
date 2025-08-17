import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom';
import App from './routes/App';
import HomePage from './components/homePage';
import Course from './courseSection/components/course';
import Login from './components/Login';
import SignUp from './components/SignUp';
const router=createBrowserRouter([
{
  path:'/',
  element:<App/>,
  children:[
    {
      path:'/',
      element:<HomePage/>
    },
    {
      path:'/courses',
      element:<Course/>
    },
    {
      path:'/signup',
      element:<SignUp/>
    }
  ]
}
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router}/>
  </StrictMode>,
)