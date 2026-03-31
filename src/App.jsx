//  
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { useState, useEffect } from "react";
import './App.css'

function App() {

     let [color,setColor] = useState("olive")

      useEffect(() => {
    document.body.style.backgroundColor = color;
  }, [color]);
  return (
    <>
     <div  className=' min-h-screen  relative'
     style={{backgroundColor:color} }
 
      > 
         <div className=' align-baseline bg-center  absolute flex flex-wrap  justify-center  bottom-12 shadow-lg left-1/2 -translate-x-1/2    py-1 text-white '> 
           <div className=' flex flex-wrap justify-center bg-blue-950 px-1.3 py-2 gap-2 rounded-3xl'>
              <button onClick={()=>{setColor("red")}} className='outline-none bg-red-500 px-5 py-2 rounded-full shadow-lg'>Red</button>
              <button onClick={()=>{setColor("yellow")}}className='outline-none bg-yellow-500 px-5 py-2 rounded-full shadow-lg'>Yellow</button>
              <button onClick={()=>{setColor("Pink")}}className='outline-none bg-pink-500 px-5 py-2 rounded-full shadow-lg'>Pink</button>
              <button onClick={()=>{setColor("Blue")}} className='outline-none bg-blue-500 px-5 py-2 rounded-full shadow-lg'>Blue</button>
              <button onClick={()=>{setColor("Green")}}className='outline-none bg-green-500 px-5 py-2 rounded-full shadow-lg'>Green</button>
              <button onClick={()=>{setColor("Purple")}}className='outline-none bg-purple-500 px-5 py-2 rounded-full shadow-lg'>Purple</button>
              <button onClick={()=>{setColor("Orange")}}className='outline-none bg-orange-500 px-5 py-2 rounded-full shadow-lg'>Orange</button>
             </div>           
         </div>
       </div>
    </>
  )
}

export default App
