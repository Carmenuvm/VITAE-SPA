import { useContext } from 'react'
import Header from './Header'
import BtnReserva from './BtnReserva'
import wave from '../assets/img/wave.svg'
import IMG from '../assets/img/mar.jpg'
import Footer from './Footer'
import { ServiciosContext } from '../context/ServiciosContext'
import { Link } from 'react-router-dom'
import React from 'react'
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaInstagram,
} from 'react-icons/fa'
const Hero = () => {
  const { servicios } = useContext(ServiciosContext)
  return (
    <>
      <section className='bg-hero-Img h-[90vh] bg-no-repeat bg-cover bg-center lg:h-screen'>
        <div className='bg-pverde hidden md:flex w-full  items-center justify-between p-3 text-sm text-letrasHead'>
          <div className='flex gap-7'>
            <p className='flex items-center gap-2'>
              <FaMapMarkerAlt /> Avenida bolivar calle 3 Valera, Trujillo.
            </p>
            <p className='flex items-center gap-2'>
              <FaCalendarAlt />
              Lun-Dom: Las 24 horas
            </p>
            <p className='flex items-center gap-2'>
              <FaPhoneAlt />
              0424-1234567
            </p>
          </div>
          <div className='flex items-center gap-3'>
            <FaFacebookF />
            <FaTwitter />
            <FaInstagram />
          </div>
        </div>
        <Header />
        <div className='flex flex-col justify-center h-[80vh] w-full items-center'>
          <div className='flex flex-col items-center'> 
            <h1 className='text-6xl font-workSans p-7 text-pverde font-bold leading-10 tracking-[3px] break-words'>
              VITAE SPA
            </h1>
            <p className='text-4xl font-workSans text-white text-center'>¡Un lugar para cuidarte y relajarte!</p>
            <BtnReserva />
          </div>
        </div>
      </section>

      <section className='flex flex-col gap-16 relative min-h-screen'>
        <img
          className='absolute left-0 right-0 w-full h-auto z-0 sm:-top-28 md:-top-40 lg:-top-44 xl:-top-56'
          src={wave}
          alt=''
        />


        <div className='relative z-20 text-center pt-7 md:w-full'>
          <div id='text-seccion' className='flex flex-col gap-7 items-center'>
            <h2 className='font-satisfy mt-20 z-20 text-[65px] text-verdeOscuro md:w-3/4'>
              ¿Quienes somos?
            </h2>

            <div className="w-full h-100 px-8">
            <div className="w-full h-[420px] bg-cover bg-center bg-mar-img">
                <div className="bg-gray-900 bg-opacity-60 flex justify-end h-full">
                    <div className="px-20 mt-10 z-10 max-w-xl">
                        <h2 className="text-3xl z-7 text-white font-semibold">VITAE SPA</h2>
                        <p className="mt-3 text-white"> Nos dedicamos a cuidar tu bienestar integral, combinando salud, belleza y relajación en un solo lugar. Nuestro objetivo es brindarte experiencias únicas que renueven tu cuerpo, mente y espíritu, a través de tratamientos personalizados y atención de calidad.

Ofrecemos una amplia gama de servicios estéticos, terapéuticos y de relajación, diseñados para mejorar tu calidad de vida, aliviar el estrés y realzar tu belleza natural. </p>
                </div>
            </div>
    </div>
              </div>
            </div>
          </div>
       

      
    {/* 
        <div className='flex flex-wrap items-center justify-center gap-0'>
          {servicios ? (
            servicios.slice(0, 4).map((servicio) => (
              <Link to='/Reserva' key={servicio._id}>
                <article
                  key={servicio._id}
                  className='flex flex-col w-[300px] mb-10'
                >
                  <figure className='w-full flex flex-col justify-center items-center gap-6'>
                    <div className='w-8/12 h-33 flex justify-center'>
                      <img src={servi} alt='imagen predeterminada' />
                    </div>
                    <figcaption>
                      <p>{servicio.servicio}</p>
                    </figcaption>
                    <div className='bg-backTurquesa h-[2px] w-3/5'></div>
                  </figure>
                </article>
              </Link>
            ))
          ) : (
            <h2 className='font-satisfy text-center text-[60px]'>
              No estamos ofreciendo servicios
            </h2>
          )}
        </div>
        <div className='flex justify-center pb-16'>
          <BtnReserva />
        </div>

*/}
      </section>


      <section className=" flex flex-col mt-8 gap-16 relative min-h-screen bg-pverde">
        <h2 className='font-satisfy mt-6 z-6 text-[65px] flex justify-center text-white'>
              Nuestro Servicios
            </h2>
        <div className="md:flex md:mx-4">
            <div className="h-64 rounded-md overflow-hidden bg-cover bg-center md:w-1/2 bg-fac-img">
                <div class="bg-gray-900 bg-opacity-50 flex items-center h-full">
                    <div class="px-10 max-w-xl">
                        <h2 class="text-2xl text-white font-semibold">Tratamiento Facial</h2>
                        <p class="mt-2 text-white">enfocados en la limpieza profunda, hidratación y revitalización de la piel, ayudando a mejorar su textura, luminosidad y apariencia general, mientras promueve relajación y bienestar.</p>
                    </div>
                </div>
            </div>
            
            <div class=" md:mx-4 rounded-md overflow-hidden bg-cover bg-center md:w-1/2 bg-mas-img">
              <div class="bg-gray-900 bg-opacity-50 flex items-center h-full">
                <div class="px-10 max-w-xl">
                  <h2 class="text-2xl text-white font-semibold">Masajes</h2>
                  <p class="mt-2 text-white">Programa de masajes enfocado en la relajación, alivio de tensiones y bienestar integral, combinando técnicas terapéuticas que equilibran cuerpo y hombres.</p>
                </div>
              </div>
            </div>
                <div class=" md:mx-4 rounded-md overflow-hidden bg-cover bg-center md:mt-0 md:w-1/2 bg-cor-img">
                    <div class="bg-gray-900 bg-opacity-50 flex items-center h-full">
                        <div class="px-10 max-w-xl">
                            <h2 class="text-2xl text-white font-semibold">Tratamientos corporales</h2>
                            <p class="mt-2 text-white text">Los tratamientos corporales ofrecen una experiencia de bienestar integral, enfocada en la relajación, la renovación de la piel y el equilibrio del cuerpo, utilizando técnicas especializadas que mejoran la salud y la armonía corporal. </p>
                        </div>
                    </div>
                </div>
            
        </div>
      </section>
      
      <section><div class="mt-16">
                <h3 class="font-satisfy text-[65px] text-verdeOscuro text-center py-4 text-2xl font-medium">Testimonio</h3>
               <div class="md:flex md:gap-6 md:mx-4">

 
  <div class="w-full max-w-sm mx-auto bg-white rounded-md shadow-md p-6 text-center">
    
    <div class="w-24 h-24 mx-auto rounded-full bg-cover bg-center bg-tes1-img"></div>

    <div class="mt-4">
      <h3 class="text-gray-700 uppercase font-bold text-sm">
        Carlos García
      </h3>
      <p class="text-gray-500 text-sm mt-2 italic">
        "Desde el momento en que entré sentí tranquilidad. El masaje fue excelente y el ambiente me permitió desconectarme totalmente del estrés diario. Sin duda, volveré."
      </p>
    </div>
  </div>

 
  <div class="w-full max-w-sm mx-auto bg-white rounded-md shadow-md p-6 text-center">
    
    <div class="w-24 h-24 mx-auto rounded-full bg-cover bg-center bg-tes2-img"></div>

    <div class="mt-4">
      <h3 class="text-gray-700 uppercase font-bold text-sm">
        María Terán
      </h3>
      <p class="text-gray-500 text-sm mt-2 italic">
        “La atención fue impecable y muy profesional. Los tratamientos me ayudaron a relajarme ya sentir.
      </p>
    </div>
  </div>

  
  <div class="w-full max-w-sm mx-auto bg-white rounded-md shadow-md p-6 text-center">
    
    <div class="w-24 h-24 mx-auto rounded-full bg-cover bg-center bg-tes3-img"></div>

    <div class="mt-4">
      <h3 class="text-gray-700 uppercase font-bold text-sm">
        Juan Castellanos
      </h3>
      <p class="text-gray-500 text-sm mt-2 italic">
        "Un lugar hermoso, lleno de calma y armonía. Cada tratamiento está pensado para brindar bienestar y cuidado personal. Fue una experiencia maravillosa".
      </p>
    </div>
  </div>

</div>
            </div></section>      

      <Footer />
    </>
  )
}

export default Hero
