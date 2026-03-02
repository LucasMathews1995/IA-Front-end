
import { ReactNode } from "react";
import { Button } from "./Button";
import Link from "next/link";


interface FormLoginProps{
    
    children: React.ReactNode;
  onClick: () => void;
}


export const FormLogin= ({ children, onClick }: FormLoginProps) => {


return(

    
    
    <div className=" grid gap-y-4 w-96 p-8 rounded-2xl shadow-xl bg-white/30 backdrop-blur-md border border-white/20 ">
        <h2 className="text-3xl  text-center text-white">  {children}</h2>

            <Button onClick={onClick} type = "submit" >
        Entrar
    </Button>
       
        <div className="flex flex-row">   
             <h6 className="px-2">Ainda não se cadastrou?</h6>
        <Link className = "text-white hover:text-blue-500" href = "./cadastro">Cadastre-se</Link></div>
         
    </div>

);



};