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
import ProtectedRoute from './components/ProtectedRoutes';
import { AuthProvider } from './Context/AuthProvider';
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
      element:(
        <ProtectedRoute>
            <Course/>
        </ProtectedRoute>
    )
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
    <AuthProvider>    {/* ✅ wrap everything */}
      <RouterProvider router={router}/>
    </AuthProvider>
  </StrictMode>,
);