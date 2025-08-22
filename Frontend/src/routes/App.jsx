
import "./App.css";
import Footer from '../components/Footer'
import Header from '../components/Header'

import { Outlet } from "react-router-dom";
import Login from "../components/Login";
import { AuthProvider } from "../Context/AuthProvider";
function App() {
 

  return (
    <>
    
   <Header/>
   <Outlet/>
   <Footer/>
   
    </>
  )
}

export default App
