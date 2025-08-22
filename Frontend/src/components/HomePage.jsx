import { useEffect, useState } from "react";
import list from "../../public/List.json"
import FreeBook from "./FreeBook";
const HomePage = () => {
const filterData=list.filter((data)=>data.categaory==="Free");
  return (
    <div className="w-[100%] dark:bg-black  lg:mt-18 mt-16 dark:text-white">
    <div className=" w-[92%] mx-auto dark:bg-black dark:text-white flex flex-col lg:flex-row justify-around">
      {/* First Section */}
      {/* First-Part */}
      {/* desktop */}
      <div className="hidden lg:block md:text-4xl mt-10 lg:w-[65%] lg:text-5xl font-medium pt-7 order-1">
        <div className="flex flex-col mt-5">
          <h1>Hello, welcome here to learn</h1>
          <div className="flex items-center">
            <h1>something </h1>
            <h1 className="text-pink-600"> new everyday!!!</h1>
          </div>
        </div>
        <div className="flex flex-col text-xl mt-5">
          <h1>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus illum
            aut dicta aliquam quis recusandae inventore eligendi corrupti fugit
            animi iure unde eveniet laborum maiores, ab maxime voluptatibus eum
            debitis! Eos fugit voluptatum ducimus praesentium molestiae totam
            fugiat quidem nobis quo quaerat repudiandae voluptatem blanditiis
            distinctio quae quod, dicta accusamus mollitia impedit quasi
            doloremque veritatis facilis! Non molestias ut optio.
          </h1>
         <input type="text" className="hover:bg-white dark:hover:bg-black 
         dark:focus:bg-black focus:bg-white border border-gray-300 outline-none dark:bg-black bg-white  mt-6 text-lg p-2 rounded-xl pl-4 pr-4" placeholder="enter your email to login " name="seearch"></input>
         <div className="mt-3">
       <button className="bg-pink-600 rounded-xl py-2 px-7 ">Submit</button></div>
        </div>
       
      </div>

      {/* mobile */}
      <div className="flex flex-col lg:hidden order-2 mt-10 text-2xl w-full font-medium pt-7">
        <div className="flex flex-col mt-5">
          <h1>Hello, welcome here to learn</h1>
          <div>
            <h1>something </h1>
            <h1 className="text-pink-600"> new everyday!!!</h1>
          </div>
        </div>
        <div className="flex flex-col text-lg mt-5">
          <h1>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus illum
            aut dicta aliquam quis recusandae inventore eligendi corrupti fugit
            animi iure unde eveniet laborum maiores, ab maxime voluptatibus eum
            debitis! Eos fugit voluptatum ducimus praesentium molestiae totam
            fugiat quidem nobis quo quaerat repudiandae voluptatem blanditiis
            distinctio quae quod, dicta accusamus mollitia impedit quasi
            doloremque veritatis facilis! Non molestias ut optio.
          </h1>
          
         <input type="text" className="hover:bg-white  focus:bg-white border border-gray-300 dark:bg-black dark:text-white outline-none  bg-white  text-lg p-2  rounded-2xl mt-6 pl-4 pr-4" placeholder="search" name="seearch"></input>
         <div className="mt-3 ml-1 text-sm">
       <button className="bg-pink-600 rounded-lg py-1.5 px-2 ">Submit</button></div>
       
        </div>
      </div>

      {/* Second-Part */}
      <div className="lg:w-[30%] max-w-full mt-10 order-1 lg:order-2">
        <img
          src="/Banner.png"
          alt="image"
          className="max-w-full h-auto object-contain"
        />
      </div>
    </div>
    {/* Second Section */}
    <div className="max-w-auto">
       <FreeBook/>
       </div>
    </div>
  );
};

export default HomePage;
