import Link from "next/link";

export default function Navbar() {


  return (
  <div className="flex row-auto   gap-16 items-center justify-start pl-16 h-12 py-2 text-amber-50 bg-black/20 " >
    <div className=" flex items-center justify-center w-100  gap-6 px-4 font-bold">
  <ul className="flex gap-4 items-center h-10">
  <li className=" flex hover:text-blue-100  w-fit justify-center h-full items-center rounded-2xl   hover:bg-black/70   text-white px-2 "><Link href="/">Services</Link></li>

  <li className="flex hover:text-blue-100  w-fit justify-center h-full items-center rounded-2xl  hover:bg-black/70   text-white px-2 " ><Link href="/">Procura</Link></li>
  <li className="flex hover:text-blue-100   w-fit justify-center h-full items-center rounded-2xl   hover:bg-black/70   text-white px-2 "><Link href="/">Fazeres</Link></li></ul>
 
    </div>
       <h1 className="flex text-white whitespace-nowrap h-full justify-center items-center w-full  font-black">COMPANHIA LM EVAN</h1>
     <div className=" flex items-center justify-center w-100  gap-6 ml-auto  px-4 font-bold ">
  <ul className="flex gap-4 items-center h-10">
  <li className=" flex hover:text-blue-100  w-fit justify-center h-full items-center rounded-2xl   hover:bg-black/70   text-white px-2"><Link href="/">Services</Link></li>

  <li className="flex hover:text-blue-100  w-fit justify-center h-full items-center rounded-2xl  hover:bg-black/70   text-white px-2" ><Link href="/">Procura</Link></li>
  <li className="flex hover:text-blue-100 border  w-fit justify-center h-full items-center    hover:bg-black/70   text-white px-2"><Link href="/">Fazeres</Link></li></ul>
   <button className="flex mr-2   text-white hover:text-white/70">
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24" 
      strokeWidth={2} 
      stroke="currentColor" 
      className="w-5 h-5"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
  </button>
    </div>
  

  </div>
  );
}