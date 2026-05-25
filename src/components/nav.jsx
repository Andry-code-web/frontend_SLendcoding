

export default function Nav() {
    return (
        <div className="flex p-2 bg-white/70 backdrop-blur-[3px] justify-around items-center h-20 shadow-2xs fixed w-full">
            <img src="/logo.png" alt="Logo" className="h-10 w-14" />
            <ul className="flex justify-center items-center gap-10 font-semibold font-inter text-sm" >
                <li><a href="#" className="border-b-2 border-[#042C53] duration-300 ">Inicio</a></li>
                <li className="text-[#6B7280] hover:text-[#042C53] duration-200"><a href="#">Catalogo</a></li>
                <li className="text-[#6B7280] hover:text-[#042C53] duration-200"><a href="#">Contacto</a></li>
                <li className="text-[#6B7280] hover:text-[#042C53] duration-200"><a href="#">Sobre Nosotros</a></li>
                <li className="text-[#6B7280] hover:text-[#042C53] duration-200"><a href="#">Caso de Exito</a></li>
            </ul>
        </div>
    );
}   