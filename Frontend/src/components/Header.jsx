import { useContext, useEffect, useState } from "react";
import Login from "./Login"
import { checkLoginStatus, destroyLoginStatusFrontend } from "../services/authServices";
import { useAuth } from "../Context/AuthProvider";

const Header = () => {
  const [sticky, setSticky] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem("theme") ? localStorage.getItem("theme") : "light")
 const { user, loading, setUser } = useAuth();
   console.log("User in Header:", user);
  const element = document.documentElement;
  useEffect(() => {
    const handlerScroll = () => {
      if (window.scrollY > 0) {
        setSticky(true);
      } else {
        setSticky(false);
      }
    }
    window.addEventListener("scroll", handlerScroll);
    return () => {
      window.removeEventListener("scroll", handlerScroll);
    }
  }, []);
  

  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
      document.body.classList.add("dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
      document.body.classList.remove("dark");
    }
  }, [theme])
 
  const handleLogout = async () => {
    try {
      destroyLoginStatusFrontend().then(response=>{
      console.log("Logout response:", response);
        if (response.message === "Logout successful") {
    setUser(null); // ✅ clear user state
    console.log("Logout successful");
    window.location.reload(); // ✅ reload page
  } else {
    console.error("Logout failed");
  }
     })
    }catch(error){
      console.error("Error during logout:", error);
    }
  }

  return (
    <div className={`w-full fixed  dark:text-white  top-0 right-0 left-0 dark:bg-black ${sticky ? "bg-blue-200  top-0 right-0 left-0 dark:bg-black dark:text-white shadow-lg sticky-navbar duration-300  flex items-center transition-all ease-in-out z-4" : " *:"
      }`}>
      <div className="navbar w-[94%] mx-auto flex  ">
        <div className=" w-full flex items-center justify-between bg-transparent">
          <div className="dropdown flex">
            <div>
              <div tabindex="0" role="button" className=" btn btn-ghost lg:hidden">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
              </div>
              <ul
                tabindex="0"
                className="menu menu-sm dropdown-content dark:text-white dark:bg-black bg-base-100 rounded-box z-1 mt-3 w-52 p-2 ">
                <li><a href="/">Home</a></li>
                <li><a href="/courses" >Courses</a></li>
                <li><a>Contact Us</a></li>
                <li><a>About Us</a></li>

              </ul>
            </div>
            <div>
              <a className="btn btn-ghost text-xl">daisyUI</a>
            </div>
          </div>
          <div className="flex items-center">
            <div>
              <input type="text" placeholder="Search" className=" w-20 lg:hidden hover:bg-white dark:hover:bg-black  dark:bg-black dark:text-white
         dark:focus:bg-black focus:bg-white border dark:focus:text-white border-gray-300 outline-none  md:w-auto  bg-white rounded-2xl p-2" /></div>

            <div className="!hover:bg-transparent hover:bg-white  focus:bg-white  lg:hidden">

              <label className="swap swap-rotatehover:bg-white  focus:bg-white ">
                {/* <!-- this hidden checkbox controls the state --> */}
                <input type="checkbox" className="hover:bg-white  focus:bg-white theme-controller" value="synthwave" />

                {/* <!-- sun icon --> */}
                <svg
                  className="swap-off h-7 w-7 fill-current hover:bg-transparent"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  onClick={() => { setTheme(theme === "light" ? "dark" : "light") }}>
                  <path
                    d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                </svg>

                {/* <!-- moon icon --> */}
                <svg
                  className="swap-on h-7 w-7 fill-currenthover:bg-white  focus:bg-white "
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  onClick={() => { setTheme(theme === "dark" ? "light" : "dark") }}>
                  <path
                    d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                </svg>
              </label>

            </div>
            <div className="lg:hidden ml-4">
{user?.loggedIn ? ( <button
                className="btn"
                onClick={handleLogout}
              >
                Logout
              </button>) : (
                 <button
                className="btn"
                onClick={() => document.getElementById("my_modal_3").show()}
              >
                Login
              </button>
              )}
             
             
            </div>
          </div>
        </div>
        {/* Desktop */}
        <div className="navbar-center hidden lg:flex mx-auto w-[96%] bg-transparent justify-between ">
          <div>
            <a className=" md:hidden btn btn-ghost text-xl">daisyUI</a>
          </div>
          <div className="flex items-center">
            <ul className="menu menu-horizontal flex justify-between ">
              <li><a href="/">Home</a></li>
              <li><a href="/courses" >Courses</a></li>
              <li><a>Contact Us</a></li>
              <li><a>About Us</a></li>
              <li>
                <input type="text" placeholder="Search" id="headerinput" className="hover:bg-white dark:hover:bg-black 
         dark:focus:bg-black dark:focus:text-white focus:bg-white border border-gray-300 outline-none dark:bg-black dark:text-white  w-80 bg-white md:w-auto  p-2 rounded-2xl " />
              </li>
              <li className="!hover:bg-transparent hover:bg-white  focus:bg-white ">
                <label className="swap swap-rotatehover:bg-white  focus:bg-white ">
                  {/* <!-- this hidden checkbox controls the state --> */}
                  <input type="checkbox" className="hover:bg-white  focus:bg-white theme-controller" value="synthwave" />

                  {/* <!-- sun icon --> */}
                  <svg
                    className="swap-off h-7 w-7 fill-current hover:bg-transparent"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    onClick={() => { setTheme(theme === "light" ? "dark" : "light") }}>
                    <path
                      d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
                  </svg>

                  {/* <!-- moon icon --> */}
                  <svg
                    className="swap-on h-7 w-7 fill-currenthover:bg-white  focus:bg-white "
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    onClick={() => { setTheme(theme === "dark" ? "light" : "dark") }}>
                    <path
                      d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
                  </svg>
                </label>
              </li>
            </ul>
            <div className="">
              {/* Open the modal using document.getElementById('ID').showModal() method */}
              {user?.loggedIn ? ( <button
                className="btn"
                onClick={handleLogout}
              >
                Logout
              </button>) : (
                 <button
                className="btn"
                onClick={() => document.getElementById("my_modal_3").show()}
              >
                Login
              </button>
              )}
             
             
            </div>

          </div>
        </div>
      </div>
       <Login/>
    </div>
  );
}

export default Header;
