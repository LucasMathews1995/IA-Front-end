
interface CardProps{

}

export const Card= ({
   
} ) => {
    return(<>
    
<div className="flex inset-0 bg-linear-to-t from-black/80 to-black/50 w-fit h-fit hover:from-black rounded-2xl hover:-translate-y-4 ">
  <div className="relative h-full flex flex-col justify-end p-8 text-white ">
   
    <span className="text-[10px] font-black uppercase tracking-[0.2em] mb-3 opacity-80">
      Featured Fundraise
    </span>
    

    <h3 className="text-2xl font-bold leading-tight">
      Nome do Seu Projeto
    </h3>
    
   
    <p className="text-sm mt-3  transition-opacity">
      Curta descrição sobre o projeto.
    </p>
  </div>
</div>
    
    
    </>);
}