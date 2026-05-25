import Nav from "../components/nav.jsx";
import {
    RiArrowRightLine,
    RiInfoI,
    RiShieldLine,
    RiCheckLine,
    RiPuzzleLine,
    RiCustomerService2Line,
    RiStarFill,
    RiFundsLine,
    RiAedLine,
    RiTeamLine,
    RiInstagramLine,
    RiTiktokFill,
    RiLinkedinLine,
} from "@remixicon/react";

export default function Inicio() {
    return (
        <div>
            <Nav />
            <main className="w-full min-h-screen pt-20">
                <section className="w-[75%] mx-auto">
                    <div className="w-full min-h-[500px] flex justify-between items-center gap-10">

                        <div className="w-1/2 text-inter">
                            <div className="flex justify-start items-center gap-4 mb-6 bg-[#E5E7EB] w-fit py-2 px-4 rounded-full border border-[#042C53]/20">
                                <span className="w-[7px] h-[7px] bg-[#8A75FF] rounded-full"></span>

                                <p className="text-xs font-semibold text-[#042C53] uppercase">
                                    Nueva versión 4.0 disponible
                                </p>
                            </div>

                            <h2 className="text-5xl font-bold leading-tight">
                                Transforma tu operación digital
                                <span className="text-[#042C53] ms-2">
                                    con nosotros
                                </span>
                            </h2>

                            <p className="mt-6 text-gray-500 text-lg">
                                El ecosistema de software más completo para escalar tu negocio. Optimiza procesos, mejora la colaboración y toma decisiones basadas en datos en tiempo real.
                            </p>

                            <div className="w-fit mt-6">
                                <a href="#" className="h-14 cursor-pointer bg-[#042C53] text-white px-6 py-2 rounded-md hover:bg-[#02192f] flex justify-center items-center gap-2">Ver Catálogo <RiArrowRightLine /></a>
                            </div>
                        </div>

                        <div className="w-1/2 flex justify-center">
                            <img
                                src="/banner.png"
                                alt="Header"
                                className="max-w-full"
                            />
                        </div>

                    </div>
                </section>
                <section className="w-full mt-10 bg-white py-10">
                    <h3 className="text-center text-lg uppercase font-semibold text-[#9CA3AF]">Empresas que confiena en nosotros</h3>
                    <div className="flex justify-center items-center gap-15 mt-10">
                        <img src="/logo1.png" alt="Logo" className="w-16 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer" />
                        <img src="/logo2.png" alt="Logo" className="w-16 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer" />
                        <img src="/logo3.png" alt="Logo" className="w-20 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer" />
                        <img src="/logo4.png" alt="Logo" className="w-16 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer" />
                        <img src="/logo5.png" alt="Logo" className="w-24 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer" />
                        <img src="/logo6.png" alt="Logo" className="w-20 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer" />
                    </div>
                </section>
                <section className="w-[80%] mx-auto p-20">
                    <div className="w-full h-full">
                        <div className="w-full flex flex-col justify-center items-center">
                            <h2 className="text-4xl font-bold text-black">Soluciones destacadas</h2>
                            <p className="w-2/3 text-center text-lg text-gray-500 mt-2">Herramientas diseñadas específicamente para resolver los retos más complejos de tu industria.</p>
                        </div>

                        <div className="grid grid-cols-3 gap-5 mt-10">
                            <div className="w-full bg-white shadow-sm hover:shadow-[#042C53]/10 duration-300 rounded-xl">
                                <div className="w-fit rounded-t-xl relative overflow-hidden">
                                    <img
                                        src="/soluciones.webp"
                                        alt=""
                                        className="rounded-t-xl hover:scale-105 transition duration-300"
                                    />

                                    <span className="absolute top-2 right-2 flex justify-center items-center py-1 px-3 bg-[#042C53]/50 text-white text-xs font-bold rounded-full">
                                        mas popular
                                    </span>
                                </div>
                                <div className="w-full flex flex-col gap-4 p-5">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#042C53]/10">
                                        <RiInfoI className="text-[#042C53]" size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#042C53]">Software Administrativo</h3>
                                    <p className="text-sm text-[#6B7280]">Gestiona ingresos, gastos, inventarios y reportes desde una sola plataforma intuitiva y segura. Diseñado para optimizar la operación diaria de tu empresa.</p>
                                    <a href="" className="text-[#042C53] hover:underline duration-200 font-medium text-sm flex items-center gap-1 mt-2">Ver detalles <RiArrowRightLine size={15} /></a>
                                </div>
                            </div>

                            <div className="w-full bg-white shadow-sm hover:shadow-[#042C53]/10 duration-300 rounded-xl">
                                <div className="w-fit rounded-t-xl overflow-hidden">
                                    <img src="/soluciones.webp" alt="" className="rounded-t-xl hover:scale-105 transition duration-300" />

                                </div>
                                <div className="w-full flex flex-col gap-4 p-5">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#042C53]/10">
                                        <RiInfoI className="text-[#042C53]" size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#042C53]">Software Administrativo</h3>
                                    <p className="text-sm text-[#6B7280]">Gestiona ingresos, gastos, inventarios y reportes desde una sola plataforma intuitiva y segura. Diseñado para optimizar la operación diaria de tu empresa.</p>
                                    <a href="" className="text-[#042C53] hover:underline duration-200 font-medium text-sm flex items-center gap-1 mt-2">Ver detalles <RiArrowRightLine size={15} /></a>
                                </div>
                            </div>

                            <div className="w-full bg-white shadow-sm hover:shadow-[#042C53]/10 duration-300 rounded-xl">
                                <div className="w-fit rounded-t-xl overflow-hidden">
                                    <img src="/soluciones.webp" alt="" className="rounded-t-xl hover:scale-105 transition duration-300" />

                                </div>
                                <div className="w-full flex flex-col gap-4 p-5">
                                    <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-[#042C53]/10">
                                        <RiInfoI className="text-[#042C53]" size={20} />
                                    </div>
                                    <h3 className="text-xl font-bold text-[#042C53]">Software Administrativo</h3>
                                    <p className="text-sm text-[#6B7280]">Gestiona ingresos, gastos, inventarios y reportes desde una sola plataforma intuitiva y segura. Diseñado para optimizar la operación diaria de tu empresa.</p>
                                    <a href="" className="text-[#042C53] hover:underline duration-200 font-medium text-sm flex items-center gap-1 mt-2">Ver detalles <RiArrowRightLine size={15} /></a>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-center items-center mt-10">
                            <a href="" className="w-fit py-3 px-8 rounded-lg bg-white hover:bg-[#042C53] hover:text-white duration-200 text-[#042C53] text-sm font-medium">Explorar todo el catalogo</a>
                        </div>
                    </div>
                </section>
                <section className="w-full bg-[#042C53]">
                    <div className="w-[80%] mx-auto py-20">
                        <div className="w-full flex gap-5">
                            <div className="w-1/2 flex flex-col justify-center gap-4">
                                <h3 className="text-3xl font-bold text-white">Por qué las empresas eligen SLCode</h3>
                                <p className="text-white/70">No solo ofrecemos software, construimos la infraestructura digital que permite a tu empresa operar con la agilidad de una startup y la robustez de una corporación global.</p>
                                <div className="flex flex-col mt-5 gap-5">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-white/20 rounded-lg p-2 text-white"><RiShieldLine /></div>
                                        <div>
                                            <h4 className="text-white font-semibold">Seguridad de grado bancario</h4>
                                            <p className="text-sm text-white/70">Infraestructura certificada ISO 27001 con encriptación end-to-end y auditorías de seguridad constantes.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-white/20 rounded-lg p-2 text-white"><RiPuzzleLine /></div>
                                        <div>
                                            <h4 className="text-white font-semibold">Integracion nativa</h4>
                                            <p className="text-sm text-white/70">API abierta y más de 500 conectores pre-construidos para sincronizar con tus herramientas actuales.</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="bg-white/20 rounded-lg p-2 text-white"><RiCustomerService2Line /></div>
                                        <div>
                                            <h4 className="text-white font-semibold">Soporte técnico dedicado</h4>
                                            <p className="text-sm text-white/70">Asistencia 24/7 con ingenieros especializados y tiempos de respuesta garantizados por SLA.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="w-1/2 flex justify-center items-center">
                                <div className="bg-white/10 flex p-4 rounded-xl flex-col gap-4 w-[80%] mx-auto shadow-2xl">
                                    <div className="flex justify-between items-center">
                                        <div className="flex flex-col gap-1">
                                            <p className="text-white/70">Rendimiento Global</p>
                                            <p className="text-white text-4xl font-bold">99.99% <span className="text-lg font-normal">Uptime</span></p>
                                        </div>
                                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-500/10 text-green-500"><RiCheckLine size={20} /></div>
                                    </div>
                                    <div className="flex flex-col gap-2 justify-between items-center">
                                        <div className="w-full flex flex-col gap-1">
                                            <div className="flex justify-between items-center">
                                                <p className="text-white/70 text-xs">Latencia media</p>
                                                <p className="text-white text-sm font-bold">45ms</p>
                                            </div>
                                            <div className="w-full bg-white/10 rounded-full h-2">
                                                <div className="w-[80%] bg-green-500 h-2 rounded-full"></div>
                                            </div>
                                        </div>

                                        <div className="w-full flex flex-col gap-1">
                                            <div className="flex justify-between items-center">
                                                <p className="text-white/70 text-xs">Satisfacción de usuarios</p>
                                                <p className="text-white text-sm font-bold">4.9/5</p>
                                            </div>
                                            <div className="w-full bg-white/10 rounded-full h-2">
                                                <div className="w-[98%] bg-green-500 h-2 rounded-full"></div>
                                            </div>
                                        </div>

                                        <div className="w-full flex flex-col gap-1">
                                            <div className="flex justify-between items-center">
                                                <p className="text-white/70 text-xs">Resolución en primera llamada</p>
                                                <p className="text-white text-sm font-bold">85%</p>
                                            </div>
                                            <div className="w-full bg-white/10 rounded-full h-2">
                                                <div className="w-[85%] bg-green-500 h-2 rounded-full"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="w-full h-screen bg-white flex justify-center items-center">
                    <div className="w-4/5 bg-[#E7E6E2] rounded-4xl p-10 shadow-xl">
                        <div className="flex w-full gap-5">
                            <div className="w-1/2 flex flex-col justify-center gap-7">
                                <p className="w-fit bg-white px-2 py-1 rounded-lg shadow-sm flex justify-center items-center text-[#042C53] font-semibold text-sm gap-1"><RiStarFill className="text-yellow-400" size={15} />Casos de exito</p>
                                <h3 className="text-3xl font-bold text-black">Cómo GlobalLogistics redujo sus costos operativos un 30%</h3>
                                <p>"La implementación de la suite de SL end couding nos permitió consolidar 5 sistemas heredados en una única plataforma unificada. El retorno de inversión se logró en los primeros 4 meses."</p>
                                <div className="">
                                    <div className="flex gap-2">
                                        <img src="https://unavatar.io/github/Andry-code-web" alt="" className="w-12 h-12 rounded-full" />
                                        <div>
                                            <p className="font-semibold">Andres Felipe Martinez</p>
                                            <p className="text-sm text-black/70">CTO, GlobalLogistics</p>
                                        </div>
                                    </div>
                                </div>
                                <a href="" className="w-fit text-[#042C53] font-semibold flex justify-center items-center gap-1 hover:underline decoration-[#042C53] duration-500"> Leer el caso completo <RiArrowRightLine size={15} /></a>
                            </div>
                            <div className="w-1/2 grid grid-cols-2 grid-rows-2 gap-5 p-10">
                                <div className="w-full h-full bg-white rounded-xl p-5 flex flex-col gap-2">
                                    <div className="w-fit p-4 bg-green-600/10 rounded-xl text-white"><RiFundsLine className="rotate-180 scale-x-[-1] text-green-600" size={25} /></div>
                                    <h3 className="text-3xl font-bold text-black">30%</h3>
                                    <p className="text-black/70 text-sm">Reducción de costos</p>
                                </div>
                                <div className="w-full h-full bg-white rounded-xl p-5 flex flex-col gap-2">
                                    <div className="w-fit p-4 bg-blue-600/10 rounded-xl text-white"><RiAedLine className="text-blue-600" size={25} /></div>
                                    <h3 className="text-3xl font-bold text-black">3x</h3>
                                    <p className="text-black/70 text-sm">Mayor velocidad</p>
                                </div>
                                <div className="w-full h-full bg-white rounded-xl p-5 flex flex-col gap-2 col-span-2">
                                    <div className="w-fit p-4 bg-violet-600/10 rounded-xl text-white"><RiTeamLine className="text-violet-600" size={25} /></div>
                                    <h3 className="text-3xl font-bold text-black">+10,000</h3>
                                    <p className="text-black/70 text-sm">Usuarios migrados sin interrupción de servicio</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <section className="w-full flex flex-col items-center justify-center py-20">
                    <h2 className="font-bold text-3xl text-black">Preguntas Frecuentes</h2>
                    <p className="text-black/70 text-sm">Resolvemos tus dudas principales sobre nuestra plataforma.</p>
                    <div className="w-2/3 md:w-1/2 mt-10">
                        <div className="space-y-2 w-full">
                            <details className="group [&amp;_summary::-webkit-details-marker]:hidden">
                                <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-gray-200 bg-white px-4 py-4 font-medium text-gray-900 hover:bg-gray-50">
                                    <span>¿Cuánto tiempo toma implementar la solución?</span>

                                    <svg class="size-5 shrink-0 transition-transform duration-300 group-open:-rotate-180" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </summary>

                                <div class="p-4 bg-white border-b border-gray-200">
                                    <p class="text-gray-700">
                                        El tiempo de implementación varía según el plan y la complejidad de tu operación. Las soluciones estándar suelen estar operativas en 48 horas, mientras que las implementaciones Enterprise pueden tomar entre 2 y 4 semanas, incluyendo la migración de datos y capacitación del equipo.
                                    </p>
                                </div>
                            </details>

                            <details class="group [&amp;_summary::-webkit-details-marker]:hidden">
                                <summary class="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-900 hover:bg-gray-50">
                                    <span>¿Ofrecen integraciones con sistemas ERP existentes?</span>

                                    <svg class="size-5 shrink-0 transition-transform duration-300 group-open:-rotate-180" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </summary>

                                <div class="p-4 bg-white border-b border-gray-200">
                                    <p class="text-gray-700">
                                        Sí, ofrecemos integraciones con los principales sistemas ERP del mercado, como SAP, Oracle, Microsoft Dynamics y Odoo. Además, contamos con una API abierta para integraciones personalizadas.
                                    </p>
                                </div>
                            </details>

                            <details class="group [&amp;_summary::-webkit-details-marker]:hidden">
                                <summary class="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-900 hover:bg-gray-50">
                                    <span>¿Cómo funciona el soporte técnico 24/7?</span>

                                    <svg class="size-5 shrink-0 transition-transform duration-300 group-open:-rotate-180" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </summary>

                                <div class="p-4 bg-white border-b border-gray-200">
                                    <p class="text-gray-700">
                                        Nuestro soporte técnico opera 24/7 a través de múltiples canales: chat en vivo, correo electrónico y teléfono. Además, ofrecemos implementación personalizada y capacitación para asegurar una transición sin problemas.
                                    </p>
                                </div>
                            </details>

                            <details class="group [&amp;_summary::-webkit-details-marker]:hidden">
                                <summary class="flex cursor-pointer items-center justify-between gap-4 rounded-lg border border-gray-200 bg-white px-4 py-3 font-medium text-gray-900 hover:bg-gray-50">
                                    <span>¿Puedo cambiar de plan en cualquier momento?</span>

                                    <svg class="size-5 shrink-0 transition-transform duration-300 group-open:-rotate-180" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                                    </svg>
                                </summary>

                                <div class="p-4 bg-white border-b border-gray-200">
                                    <p class="text-gray-700">
                                        Sí, puedes cambiar de plan en cualquier momento. Nuestro sistema está diseñado para adaptarse a tus necesidades cambiantes, permitiendo actualizaciones o degradaciones sin interrumpir tus operaciones. Los cambios se reflejarán al inicio del siguiente ciclo de facturación.
                                    </p>
                                </div>
                            </details>
                        </div>
                    </div>
                    <p className="text-black/50 mt-10 font-medium">
                        ¿Tienes mas preguntas?
                    </p>
                    <a href="" className="w-fit text-[#042C53] font-semibold flex justify-center items-center gap-1 hover:underline decoration-[#042C53] duration-500 mt-5"> Contacta a nuentro equipo de ventas <RiArrowRightLine size={15} /></a>
                </section>
            </main>

            <footer className="w-full mx-auto flex flex-col items-center justify-center bg-white">
                <div className="w-full flex p-5">
                    <div className="flex gap-5">
                        <div className="w-full">
                            <div className="w-30">
                                <img src="/logo.png" alt="logo" />
                            </div>
                            <p className="w-full text-gray-700 mt-5 text-sm ">Transformando empresas a través de tecnología innovadora. Construimos el software que impulsa el futuro de tu negocio.</p>
                            <div className="flex">
                                <div>
                                    <RiLinkedinLine />
                                </div>
                                <div>
                                    <RiInstagramLine />
                                </div>
                                <div>
                                    <RiTiktokFill />
                                </div>
                            </div>
                        </div>
                        <div>
                            <h2>Producto</h2>
                            <div>
                                <a href="">Soluciones</a>
                                <a href="">Precios</a>
                                <a href="">Características</a>
                                <a href="">Demostración</a>
                                <a href="">Integraciones</a>
                            </div>
                        </div>
                        <div>
                            <h2>Compañia</h2>
                            <div>
                                <a href="">Sobre Nosotros</a>
                                <a href="">Casos de Exito</a>
                            </div>
                        </div>
                        <div>
                            <h2>Soporte</h2>
                            <div>
                                <a href="">Centro de Ayuda</a>
                                <a href="">Contacto</a>
                                <a href="">Preguntas Frecuentes</a>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div>
                            <p>© 2024 SL end coding. Todos los derechos reservados.</p>
                        </div>
                        <div>
                            <a href="">Privacidad</a>
                            <a href="">Terminos</a>
                            <a href="">Cookies</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}