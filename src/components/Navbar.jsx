import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex gap-300 px-2 text-2xl bg-violet-500 my-2 py-2'>
        <div className="logo">
            <span className='font-bold text-xl mx-8 '>ToDolist App</span>
        </div>
        <ul className='flex gap-9 mx-9'> 
            <li className='cursor-pointer hover:font-bold transition-all'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all'>Tasks</li>
            {/* <li className='cursor-pointer hover:font-bold transition-all'>Contact</li> */}
        </ul>
    </nav>
  )
}

export default Navbar