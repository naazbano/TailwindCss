import React from 'react'

const Navbar = () => {
  return (
    <>
    {/* Navabr */}
    <nav className='w-full h-14 bg-indigo-200 flex justify-between fixed px-4 md:px-4 items-center'>
        <div className= 'text-indigo-500 text-2xl  font-bold'>PW SKILLS</div>
           <ul className='md:flex hidden font-semibold'>
              <li className='mx-[10px] cursor-pointer'> Home </li> 
              <li className='mx-[10px] cursor-pointer'> About Us</li>
              <li className='mx-[10px] cursor-pointer'> Contact-Us</li>
           </ul>
           <div className='hidden md:block px-2 py-2 bg-indigo-500 text-white rounded font-bold cursor-pointer'>
            Login/SignUp
           </div>
           <div className='md:hidden'>
              <a  className='text-4xl' href="#">&#8801;</a>
           </div>
    </nav>
  </>
  )
}

export default Navbar