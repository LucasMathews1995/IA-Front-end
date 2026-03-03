
"use client";

import { AlignCenter, SendHorizontal } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ChatInput } from "../component/ChatInput";
import { headers } from "next/headers";
import router from "next/navigation";

export default function Iaprincial() {

    const [text, setText] = useState('');
    const textAreaRef = useRef<HTMLTextAreaElement>(null);
    useEffect(()=>{
        if(textAreaRef.current){
            textAreaRef.current.style.height= 'auto';
            textAreaRef.current.style.height = `${textAreaRef.current.scrollHeight}px`;
    }
        },[text])

    const handleMessage = async(e:React.FormEvent) => {
        e.preventDefault();


 const userData = {
      text
    };
    try{

        const response  = await fetch('http://localhost:8082/api/usuarios/save',{
            method:'POST',
            headers:{
                'Context-Type':'application/json'
            }, body: JSON.stringify(text)
        });
        if(response.ok){
         if(response.status === 201){
          console.log("Usuário criado com sucesso");
           
      
        console.log('Comando de redirecionamento enviado');
        }else if (response.status === 409){
          alert('Este e-mail ou usuário já está cadastrado!');
        }
      } else {
        console.error('Erro na resposta do servidor');
      }
    } catch (error) {
      console.error('Erro de rede:', error);
    }
  };   
        

    
  return( 
    <div>
        if{text === '' ?(
        <ChatInput text={text}  textAreaRef={textAreaRef} onSend={handleMessage}  ></ChatInput>
            
          
          )  :(
           <div className="flex-col flex border w-300 h-screen items-center justify-center">  
            <p>O texto está vazio</p>
            <div className="flex-row flex w-300 h-20 border justify-center items-center gap-x-2">
            <textarea ref={textAreaRef} value={text} 
            placeholder= " digite aqui" 
            onChange={(e) => setText(e.target.value)}
            className="flex-1 bg-amber-50 rounded-2xl px-4 py-2 resize-none focus:outline-none leading-relaxed text-center"/>  
             <button className="flex items-center justify-center h-12 w-12 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all shadow-md active:scale-95">
             <SendHorizontal size={20}  />
             </button>
             </div>
             </div>
            )}  

        </div>

 );

}