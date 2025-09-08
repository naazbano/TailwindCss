import React from 'react'


const Footer = () => {
  return (
    <div className='w-full h-auto bg-gray-900 pt-8 text-white flex flex-col md:flex-row flex-wrap justify-between md:px-8 '>
    <div>
      <img className='w-40 h-16' src="https://th.bing.com/th/id/OIP.wB6RV39EWzkHjoj1GR3DSwHaHa?w=216&h=216&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"/>
      <p className='my-4'>
        Email:Naazb5972gmail.com
      </p>
      <img  className= "h-16 w-40"src="https://possibleworks.com/wp-content/uploads/2021/02/rsz_8601.jp"/>
     
    </div>

  <div className='flex sm:flex-col '>
    
        <h2 className='font-bold text-2xl mt-4'>PW Skills </h2>
        <div className=" h-1 w-36 border-b-4  border-yellow-400 mt-2 rounded-2xl md:m-4 mb-12 "></div>
        <p>About Us</p>
        <p>FAQS</p>
        <p> Privacy Policy </p>
    

        
        <h2 className='font-bold text-2xl mt-4'>Abouts us </h2>
        <div className=" h-1 w-36 border-b-4  border-yellow-400 mt-2 rounded-2xl md:m-4 mb-12 "></div>
        <p>About Us</p>
        <p>FAQS</p>
        <p> Privacy Policy </p>
    
        
        <h2 className='font-bold text-2xl mt-4'>Products Skills </h2>
        <div className=" h-1 w-36 border-b-4  border-yellow-400 mt-2 rounded-2xl md:m-4 mb-12  "></div>
        <p>About Us</p>
        <p>FAQS</p>
        <p> Privacy Policy </p>
    
  </div>


    </div>
  )
}

export default Footer