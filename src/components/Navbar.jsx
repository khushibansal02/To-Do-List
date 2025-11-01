import React from 'react'

const navbar = () => {
  return (
    <nav className='justify-between bg-indigo-800 flex text-white'>
      <div className="logo">
        <span className='font-bold text-xl mx-8'> MyTask</span>
      </div>
      <ul className="flex gap-9 mx-9">
        <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
        <li className='cursor-pointer hover:font-bold transition-all'>TASKS</li>


      </ul>
      
    </nav>
  )
}

export default navbar
