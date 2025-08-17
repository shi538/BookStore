import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form"
function Login() {
   const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm()
  const onSubmit=(data)=>{
    console.log(data);
  }
  return (

    // <!-- You can open the modal using ID.showModal() method -->
    <dialog id="my_modal_3" className="logindialog">
      <div className="login-box transition-transform duration-300 ease-out 
                hover:-translate-y-3 hover:scale-102 hover:shadow-md hover:shadow-gray-500">
        <form method="dialog" className="relative" >
          <button className="btn btn-sm btn-circle btn-ghost absolute right-0 top-0">✕</button>
        </form>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-y-6 text-black  font-medium">
            <h1 className="text-white">Login here..</h1>
            <input type="email" placeholder="Enter your email" name="email" className="border border-gray-500 py-2 font-normal rounded-md pl-2" />
            <input type="paswword" placeholder="Enter your password" name="email" className="border border-gray-500 font-normal py-2 rounded-md pl-2" />
          
            <input type="submit" className="bg-pink-400 p-2 rounded-md w-auto" />
              <div className="flex justify-end">
            <p>New User <Link className="font-light underline text-blue-500" to="/signup"  onClick={() => document.getElementById("my_modal_3").close()}>SignUp</Link></p></div>
          </div>
        </form>

      </div>
    </dialog>

  );
}

export default Login;
