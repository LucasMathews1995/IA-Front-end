
"use client";


import { useRouter } from "next/navigation";
import { Card } from "./component/Card";
import { Carrousel } from "./component/Carrousel";

import Navbar from "./component/Navbar";


export default function Home() {

  const router = useRouter();
  return (<>

 <div 
  className="h-screen w-full bg-center bg-cover flex flex-col "
style={{ backgroundImage: "url('/assets/Gemini_Generated_Image_pveb2npveb2npveb.png')" }}
>


      <Navbar />
      <div className="flex flex-col items-start justify-center h-full gap-8 ml-8 bg-black/20">
        <h1 className="  text-white text-6xl font-bold">IA Projetada Para Você</h1>
        <h3 className="   text-white text-4xl font-bold">Agora você pode selecionar sua viagem para todo lugar</h3>
        <button className="text-white bg-black/90 p-4 font-bold rounded-2xl hover:bg-black/50"
         onClick={()=> router.push('./iaprincipal')}>
        Clique aqui para acessar
        </button>
      </div>


      <div className="flex-1 flex flex-row justify-end items-center pb-12 gap-4 bg-black/20">

        <Card></Card>
      



      </div>
    </div>
  </>

  );
}
