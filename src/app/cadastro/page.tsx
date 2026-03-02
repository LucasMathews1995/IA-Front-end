"use client";

import Image from "next/image";
import { useState } from "react";
import { FormCadastro } from "../component/FormCadastro";
import { useRouter } from "next/navigation";

export default function Cadastro() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

const router = useRouter();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const userData = {
      username,
      email,
      password
    };

    try {
      const response = await fetch('http://localhost:8081/api/usuarios/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        }, body: JSON.stringify(userData),
      });
      if (response.ok) {
        if(response.status === 201){
          console.log("Usuário criado com sucesso");
              router.push('./login');
      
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




  return (<>
  <div className="min-h-screen w-full flex flex-col items-center justify-center bg-linear-to-br from-blue-300 to-blue-600 gap-32 ">
    <FormCadastro
      username={username}
      setUsername={setUsername}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      onSubmit={handleSubmit}></FormCadastro>
  </div>
  </>

  );
};
