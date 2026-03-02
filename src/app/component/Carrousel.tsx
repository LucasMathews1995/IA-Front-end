import { useRef } from "react";

export function Carrousel() {
  const carouselRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (carouselRef.current) {
      const { scrollLeft, clientWidth } = carouselRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth 
        : scrollLeft + clientWidth;
      
      carouselRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group ">
      {/* Botões de Navegação */}
      <button onClick={() => scroll('left')} className="absolute left-0 z-10 bg-black/50 p-2 text-white top-1/2 -translate-y-1/2"> ◀ </button>
      <button onClick={() => scroll('right')} className="absolute right-0 z-10 bg-black/50 p-2 text-white top-1/2 -translate-y-1/2"> ▶ </button>

      {/* Trilho */}
      <div 
        ref={carouselRef}
        className="flex gap-4 overflow-x-hidden scroll-smooth"
      >
        <div className="min-w-full h-100 bg-red-500 rounded-lg">Slide 1</div>
        <div className="min-w-full  h-100 bg-green-500 rounded-lg">Slide 2</div>
        <div className="min-w-full  h-100 bg-yellow-500 rounded-lg">Slide 3</div>
      </div>
    </div>
  );
}