
import React from 'react'
import Card from './cards'
const FreeBook=()=> {
  return (
    <div className='w-[100%]'>
      <div className="w-[92%] mx-auto flex dark:bg-black flex-col mt-16 justify-around">
      <div>
        <h1 className="text-3xl font-medium pb-2">Free Offered Courses</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nostrum corporis autem animi itaque, omnis fugit officia dolores nisi dolore odio, optio atque. Quae temporibus sunt quasi a blanditiis cupiditate reprehenderit!</p>
      </div>
      <div className='  flex-col gap-5'>
         <Card/>
      </div>
    </div>
    </div>
  )
}

export default FreeBook
