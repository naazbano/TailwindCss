

function App() {
 

  return (
  <>
     {/* <div className="bg-black h-screen w-full grid place-content-center   " >
      <div className=" h-80 w-60 bg-amber-50 border-2 rounded-2xl text-black  " >
           <h1 className="text-pink-500 flex items-center justify-center font-semibold">WOMEN</h1>
            <img  className="border-2 border-amber-500 rounded-lg  relative left-6 "
            src="https://tse1.mm.bing.net/th/id/OIP.w-PjLZ4SbwbbNwKg_48n-AHaHa?pid=Api&P=0&h=180" />
           <div className="font-serif mx-auto  relative  left-1.5 ">
            Womens are god gifted for us.
           <p className="text-slate-600 ">She is more powerfull than man</p>
          </div>
      </div>
      
      <button className="bg-sky-400 mt-2 text-center  text-white sm:text-purple-900 md:text-emerald-800 text-base p-2 rounded-lg hover:bg-white hover:text-black  dark:bg-red-900"> Buynow</button>
       
     </div> */}
     <div className="bg-black h-screen grid place-content-center ">
        <div className="max-w-sm mx-auto bg-white rounded-xl overflow-hidden md:max-w-2xl md:flex">
          <div >
           <img className="h-48 w-full md:w-48 md:h-full object-cover" src="https://images.unsplash.com/photo-1743254634621-bef84a1efe13?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwyfHx8ZW58MHx8fHx8" alt="Image"/>
          </div>
          <div className="p-8">
           <div className="uppercase tracking-wide font-semibold text-sm text-indigo-500" >An  awesome cart </div>
           <a className="text-lg block mt-1 font-medium text-black hover:text-blue-700 "
            href="#">TailwindCSS is Awesome once you understad  the <span className="bg-pink-600 p-[2px]"> Power</span> of it. </a>
           <p className="mt-1 text-slate-500">Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
     </div>
     
  </>
  )
}

export default App
