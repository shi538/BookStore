import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form"
import { login } from "../services/authServices";
import { useNavigate } from "react-router-dom";
function Login() {
   const {
    register,
    handleSubmit,
    watch,
    formState: { errors,isSubmitting },
  } = useForm()
  const onSubmit=async (data)=>{
    login(data.email,data.password).then(Response=>{
        console.log(Response);
        if(Response.message==="Login successful"){
          alert("Login successful");}
           window.location.reload();
    }).catch(err=>{
      console.log("Error during login",err);
      alert("Error during login",err)
    })
     document.getElementById("my_modal_3").close();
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
            <input type="email" placeholder="Enter your email" className="border border-gray-500 py-2 font-normal rounded-md pl-2" 
             {...register("email",{required:{value:true,message:"This field is required"}})}/>
                        {errors.email && <p className="text-red-600">{errors.name.message}</p>}
            
            <input type="password" placeholder="Enter your password" className="border border-gray-500 font-normal py-2 rounded-md pl-2" {...register("password",{required:{value:true,message:"This field is required"}})}
                        />
                        {errors.password && <p className="text-red-600">{errors.name.message}</p>}
            <input type="submit" className="bg-pink-400 p-2 rounded-md w-auto"
             disabled={isSubmitting}
                        value={isSubmitting?"Submitting":"Submit"} />
              <div className="flex justify-end">
            <p>New User <Link className="font-light underline text-blue-500" to="/signup"  onClick={() => document.getElementById("my_modal_3").close()}>SignUp</Link></p></div>
          </div>
        </form>

      </div>
    </dialog>

  );
}

export default Login;
