"use client";

import { useEffect, useRef, useState } from "react";
import { FormLogin } from "../component/FormLogin";
import keycloak from '../../keycloak';
import { Button } from "../component/Button";

export default function Login() {
  const [isLogged, setIsLogged] = useState(false);
  
  const [userName, setUserName] = useState("");
  
  // useRef para evitar que o React Strict Mode inicialize o Keycloak duas vezes
  const isRun = useRef(false); 

  useEffect(() => {
    if (isRun.current) return;
    isRun.current = true;

    if (keycloak) {
      // Inicializa o Keycloak sem forçar o login imediato
      keycloak.init({onLoad: 'check-sso', checkLoginIframe: false }).then((authenticated) => {
        setIsLogged(authenticated);
        if(authenticated && keycloak?.tokenParsed){
          const nomeUsuario = keycloak.tokenParsed.name || keycloak.tokenParsed.preferred_username;
          console.log(nomeUsuario);
          setUserName(nomeUsuario);
        }
      }).catch(console.error);
    }
  }, []);

  const handleLogin = () => {
    if (keycloak) keycloak.login();
  };

  const handleLogout = () => {
    if (keycloak) keycloak.logout();
  };
return (
    <>
     <div className="min-h-screen w-full flex flex-col items-center justify-center bg-linear-to-br from-blue-300 to-blue-600 gap-32 ">
    <h1 className="flex items-center justify-center text-white text-3xl font-bold">
      BEM-VINDO, {keycloak?.tokenParsed?.given_name || "VIAJANTE"}!
    </h1>
    {isLogged ? (
 
    
    <Button onClick={handleLogout} className="bg-red-500">Sair do Sistema</Button>

) : (
  
  <FormLogin onClick={handleLogin}>Seja Bem-Vindo</FormLogin>
)}
      </div>
 </>
);






}