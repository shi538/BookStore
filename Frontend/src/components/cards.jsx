import React from "react";
import Slider from "react-slick";
import list from "../../public/List.json"
import { useState } from "react";
import { useEffect } from "react";
import { fetchAllItem } from "../services/courseItem";
const Card = () => {
    var settings = {
    dots: true,
    infinite: false,
    speed: 200,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
    
  };
  const[freeListItem,setFreeListItem]=useState([]);
  useEffect(()=>{
fetchAllItem().then((item)=>{
      setFreeListItem(item);
    }).catch((error) => {
      console.error("Error fetching items:", error);
})
  },[])
  const filterData=freeListItem.filter((data)=>data.categaory === "Free");
  return (
    <div className=" shadow-amber-950 bg-white text-black dark:text-white dark:bg-black slider-container mt-[80px] ">
        
 <Slider {...settings} >
        {filterData.map((data)=>(
        <div className="card bg-base-100  mb-2  text-black dark:text-white dark:bg-black w-96 shadow-sm  px-4 flex "  key={data.id} >
            <div id="card-shadow" className="  bg-white text-black dark:text-white dark:bg-black rounded-xl ">
  <figure>
    <img
      src={data.image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <h2 className="card-title"> 
        <h1 className=" ">{data.name}</h1>
       
      <div className="badge badge-secondary">{data.categaory}</div>
    </h2>
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit..</p>
    <div className="card-actions justify-between">
      <div className="badge badge-outline">Fashion</div>
      <div className="badge badge-outline">Products</div>
    </div>
  </div>
  </div>
</div>       
        ))}
     </Slider>
    </div>
    )
}

export default Card;
