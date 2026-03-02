"use client";// seria o botao quero no lado iluminado da sala
import { ButtonHTMLAttributes, FC } from "react"; // aqui é o manual tecnico universal , todo botão tem direito de ser clicado , desativado e ter cor, FC diz que é oficialmente um botão

export  const Button:FC<ButtonHTMLAttributes<HTMLButtonElement>> = ({onClick,children,...props})=> {// onclick é o fio eletrico , children é o que vai ser escrito no botão e props e se você quer o botão laranja , quadarado e etc
return(


    <>
    <button className="border w-full bg-[#2563EB] hover:bg-[#1D4ED8] rounded cursor-pointer h-10 text-white" onClick={onClick} {...props}>{children}</button>

    </>
);
};