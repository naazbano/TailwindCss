import { images } from "../assets/asset"

const Header = () => {
  return (
    <div>
     <header className='w-full h-auto'>
      <img className=" w-full hidden md:block "  src={images.Hero}></img>
      <img  className=" w-full md:hidden lg:hidden"src={images.Heros}></img>
     </header>

      <div className="h-auto w-full bg-black flex flex-wrap flex-col items-center text-center p-10">
        <div className="h-auto w-full bg-black flex flex-wrap flex-col items-center text-center p-10">
         <p className="font-bold text-indigo-800 text-2xl md:text-4xl">"Pure Hardwork, No shortcut"</p>
         <div className=" h-1 w-36 border-b-4  border-yellow-400 mt-2 rounded-2xl md:m-4 mb-12"></div>
        </div>  

        <div className="w-full flex flex-wrap justify-evenly ">
          <div className="flex-col items-center mb-12 w-46">
            <img  className="h-44 w-44 " src={images.student} />
            <p className="text-white font-bold text-3xl">600+</p>
            <p className="text-3xl font-bold text-gray-400">Diffrent Courses</p>
           </div>
           <div className="flex-col items-center mb-12 w-46">
            <img  className="h-44 w-44 " src={images.student} />
            <p className="text-white font-bold text-3xl">600+</p>
            <p className="text-3xl font-bold text-gray-400">Diffrent Courses</p>
           </div>
            <div className="flex-col items-center mb-12 w-46">
            <img  className="h-44 w-44 " src={images.student} />
            <p className="text-white font-bold text-3xl">600+</p>
            <p className="text-3xl font-bold text-gray-400">Diffrent Courses</p>
          </div>
        </div>
        <div className="h-auto w-full bg-black flex flex-wrap flex-col items-center text-center p-10">
         <p className="font-bold text-indigo-800 text-2xl md:text-4xl">"Never Give Up Student for Tough Time.  "</p>
         <div className=" h-1 w-36 border-b-4  border-yellow-400 mt-2 rounded-2xl md:m-4 mb-12"></div>
        </div>  
        
     <div className="w-[90%] h-auto flex flex-wrap justify-around bg-black ">
        <div className="w-64 flex flex-col  items-center mb-12 p-2">
        <img  src={images.Frame}/>
        <p className="text-2xl font-bold text-white ">PW Skill lab</p>
        <p className="text-xl font-bold text-gray-500"> Supercharge your project development with our roubst lab</p>
        </div>

          <div className="w-64 flex flex-col  items-center mb-12 rounded-full p-2">
        <img  src={images.Frame}/>
        <p className="text-2xl font-bold text-white ">PW Skill lab</p>
        <p className="text-xl font-bold text-gray-500"> Supercharge your project development with our roubst lab</p>
        </div>
          <div className="w-64 flex flex-col  items-center mb-12 border-white border-2 rounded-xl p-2">
        <img  src={images.Frame}/>
        <p className="text-2xl font-bold text-white ">PW Skill lab</p>
        <p className="text-xl font-bold text-gray-500"> Supercharge your project development with our roubst lab</p>
        </div>
          <div className="w-64 flex flex-col  items-center mb-12 border-white border-2 rounded-xl p-2">
        <img  src={images.Frame}/>
        <p className="text-2xl font-bold text-white ">PW Skill lab</p>
        <p className="text-xl font-bold text-gray-500"> Supercharge your project development with our roubst lab</p>
        </div>
          <div className="w-64 flex flex-col  items-center mb-12 px-2">
        <img  src={images.Frame}/>
        <p className="text-2xl font-bold text-white ">PW Skill lab</p>
        <p className="text-xl font-bold text-gray-500"> Supercharge your project development with our roubst lab</p>
        </div>
        
     </div>
      </div>
    
    </div>
    
  )
}

export default Header