import { SendHorizontal } from "lucide-react";
import { RefObject } from "react";

interface ChatInputProps {
  text: string;
  textAreaRef: RefObject<HTMLTextAreaElement | null> ;
  onSend: (e:React.FormEvent)=> void ;
}



export const ChatInput = ({ text,  textAreaRef, onSend }: ChatInputProps) => {
  return (
    <div className="flex-col flex border w-full max-w-[300px] h-screen items-center justify-center">
      <p className="mb-4">O texto está vazio</p>
      <div className="flex-row flex w-full h-20 border justify-center items-center gap-x-2 px-2">
        <textarea
          ref={textAreaRef}
          value={text}
          placeholder="digite aqui"
          
          className="flex-1 bg-amber-50 rounded-2xl px-4 py-2 resize-none focus:outline-none leading-relaxed text-center"
        />
        <button 
          onClick={onSend}
          className="flex items-center justify-center h-12 w-12 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-all shadow-md active:scale-95"
        >
          <SendHorizontal size={20} />
        </button>
      </div>
    </div>
  );
};