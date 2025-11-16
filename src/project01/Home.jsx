import React, { useCallback, useEffect, useRef, useState } from 'react'

function Home() {

  const [length,setlength]=useState(8)
  const [number,setnumber]=useState(false)
  const [char,setchar]=useState(false)
  const [Password,setpassword]=useState("")
  const passwordref=useRef(null)


  let passwordgenerate=useCallback(()=>{

   let pass=""
   let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
   if(number) str+="0123456789"     
   if(char) str+="@#$%^&*(){}[]"

   for(let i=0; i<length; i++){
    let ans=Math.floor(Math.random()*str.length+1)
    pass+=str.charAt(ans)
   }
setpassword(pass)
  }
  
  ,[length,number,char,setpassword])

  useEffect(    ()=>{
    passwordgenerate()
  },[length,number,char,passwordgenerate])

  const copypassword=(()=>{
  window.navigator.clipboard.writeText(Password)

  })



  return (
    <div className="h-screen w-screen flex justify-center items-center bg-gray-950">
      <div className="bg-gray-200 rounded-md p-6 w-[400px]">
        
        <div className="flex gap-2 mb-4">
          <input 
            type="text" 
            placeholder="Password"
            ref={passwordref}
            value={Password}
            className="flex-1 p-2 rounded-md border outline-none"
          />
          <button onClick={copypassword} className="px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600">
            Copy
          </button>
        </div>

     
        <div className="space-y-3">

          
          <div className="flex items-center justify-between">
            <input 
              type="range" 
              min={8} 
              max={50}
              readOnly  
              className="flex-1 mr-3 cursor-pointer"
              onChange={(e)=>{setlength(e.target.value)}}
            />
            <span className=" text-black rounded-md">
              Length:{length}
            </span>
          </div>

     
          <div className="flex flex-nowrap">
            <div className='flex '>

            <label className="flex items-center gap-2 ">
              <input type="checkbox" className="h-4 w-4"
               defaultChecked={number}
               onChange={()=>setnumber((prev)=>!prev)}
              />
              Numbers
            </label>
            <span className=" text-white rounded-md">
              
            </span>
          </div>

         
          <div className="flex ">
            <label className="flex items-center gap-2 ml-5">
              <input type="checkbox" className="h-4 w-4"
              defaultChecked={char}
             onChange={()=>{
                setchar((prev)=>!prev)} }
              />
              Characters
            </label>
            <span className=" text-white rounded-md">
              
            </span>
          </div>
            </div>

        </div>
      </div>
    </div>
  )
}

export default Home
