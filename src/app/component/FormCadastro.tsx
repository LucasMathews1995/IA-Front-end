import { Button } from "./Button";


interface FormCadastroProps{
    username:string;
    setUsername:(value:string)=>void;
    email:string;
    setEmail:(value:string)=>void;
    password:string;
    setPassword:(value:string)=>void;
    onSubmit:(e:React.FormEvent)=>void;
}

export const FormCadastro= ({
    username, setUsername, 
    email, setEmail, 
    password, setPassword, 
    onSubmit 
}: FormCadastroProps) => {


    return(<>
    <div className="bg-blue-300 grid gap-y-4 w-160 h-100 p-8 border border-white rounded-2xl shadow-xl ">
        <h1 className="text-3xl font-bold text-center text-white">CADASTRO</h1>
        <form className="grid gap-y-4 items-center justify-center max-w-sm w-full mx-auto p-6" onSubmit={onSubmit}>

               <input className="bg-white border border-white text-left rounded p-2 text-black" 
            placeholder="Nome"
             value = {username} 
             onChange={(e)=>setUsername(e.target.value)}/>

            <input className="bg-white border w-80 border-white rounded  p-2 " 
            placeholder="E-mail" 
            value={email}
            onChange={(e)=>setEmail(e.target.value)}/>

            <input className="p-2 border border-white rounded  bg-white"
            placeholder="Senha"
            type = "password"
            value=  {password}
            onChange={(e)=>setPassword(e.target.value)} />

            <Button onClick={onSubmit} type = "submit" >
      Cadastrar
    </Button>
        </form>
    </div>
    </>);
}