
"use client";


import { Card } from "./component/Card";
import { Carrousel } from "./component/Carrousel";

import Navbar from "./component/Navbar";


export default function Home() {
  return (<>

    <div className="h-screen w-full bg-[url('https://wallpapers.com/images/hd/4k-tech-iem3cz7lcor3th85.jpg')] bg-center flex flex-col">


      <Navbar />
      <div className="flex flex-col items-start justify-center border h-full gap-8">
        <h1 className="  ml-8 text-white text-6xl font-bold">IA Projetada Para Você</h1>
        <h3 className="  ml-8 text-white text-4xl font-bold">Agora você pode selecionar sua viagem para todo lugar</h3>
      </div>


      <div className="flex-1 flex flex-row justify-end items-center pb-12 gap-4">

        <Card></Card>
        <Card></Card>
        <Card></Card>
        <Card></Card>



      </div>
    </div>
  </>

  );
}
