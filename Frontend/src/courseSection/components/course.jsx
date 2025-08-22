
import { useEffect } from 'react'
import { fetchAllItem } from '../../services/courseItem'
import { useState } from 'react'
const Course=()=> {
  
  const [items, setItems] =useState([]);
  useEffect(()=>{
    fetchAllItem().then((item)=>{
      console.log("Course Items:", item);
      setItems(item);
    })
  },[])
    const filteredList=items.filter((data)=>data.categaory === "Paid")
  return (
    <div className='mt-16'>
        <div className="min-h-screen bg-gradient-to-b dark:bg-black dark:text-white  from-blue-50 to-white py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">Paid Courses</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {filteredList.map((course) => (
          <div key={course.id} className="bg-white  dark:bg-black  dark:text-white rounded-xl shadow-xl overflow-hidden hover:shadow-xl transition ">
            <img src={course.image} alt={course.title} className="h-50 w-full object-cover overflow-hidden" />
            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">{course.title}</h2>
              <p className="text-blue-600 font-bold text-lg">₹{course.price}</p>
              <button className="mt-4 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  )
}

export default Course
