import { Link } from "react-router-dom"
import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom";
import { signup } from "../services/authServices";
const SignUp = () => {
     const {
        register,
        handleSubmit,
        watch,
        formState: { errors,isSubmitting },
      } = useForm();
       const navigate = useNavigate();  // create navigate function
      const onSubmit=async (data)=>{
   signup(data.email,data.password,data.name).then(Response=>{
        console.log(Response);
        if(Response.message==="User created successfully"){
            alert("User created successfully");
        }
    }).catch(err=>{
        console.error("Error during signup:", err);
        alert("Error during signup: " + err.message);
    });
        // After successful signup, you can redirect or show a success message
        // For example, navigate to the home page or show a success modal   
    navigate("/"); 
    
  document.getElementById("my_modal_3").show();// redirect to /about
      }
    return (
        <div className="w-full  flex justify-center items-center mt-30 bg-gray-100  ">
            <div id="card-shadow " className=" shadow-sm border lg:w-1/2 w-[80%] bg-white p-6 rounded-lg hover:shadow-lg">
               

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="flex flex-col gap-2 md:gap-y-4 sm:gap-y-2.5 lg:gap-y-9 text-black ">
                        <h1 className="text-gray-800 font-bold">SIGNUP..</h1>
                        <div className="flex flex-col gap-y-1">
                            <label htmlFor="name">Name:</label>
                        <input type="text" id="name" placeholder="Enter your name" name="name" 
                        className={`border  border-gray-500 py-2 rounded-md pl-2 ${errors.name?"border border-red":" "}`}
                        {...register("name",{required:{value:true,message:"This field is required"}})}
                        />
                        {errors.name && <p className="text-red-600">{errors.name.message}</p>}
                        </div>
                        <div className="flex flex-col gap-y-1">
                             <label htmlFor="email">Email:</label>
                            <input type="email" placeholder="Enter your email" id="email" className="border border-gray-500 py-2 rounded-md pl-2"
                              {...register("email",{required:{value:true,message:"This field is required"}})}
                        />
                        {errors.email && <p className="text-red-600">{errors.name.message}</p>}
                        </div>
                        <div className="flex flex-col gap-y-1">
                             <label htmlFor="password">Password:</label>
                            <input type="password" placeholder="Enter your password" id="password" className="border border-gray-500 py-2 rounded-md pl-2" 
                              {...register("password",{required:{value:true,message:"This field is required"}})}
                        />
                        {errors.password && <p className="text-red-600">{errors.name.message}</p>}
                        </div>
                        <input type="submit" className="bg-pink-500 rounded-md p-2"
                        disabled={isSubmitting}
                        value={isSubmitting?"Submitting":"Submit"}              
                        />

                        <div className="flex justify-end font-normal">
                         <p>Old user Allready signup  <Link className=" pl-1 font-light underline text-blue-500" to="/"   onClick={() => document.getElementById("my_modal_3").show()}>Login</Link></p></div>

                    </div>
                </form>
            </div>
        </div>

    );
}
export default SignUp;