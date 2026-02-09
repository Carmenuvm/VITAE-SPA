import React from 'react'
import { Link } from 'react-router-dom'

const BtnReserva = () => {
  return (
    <Link to='/Reserva' className='z-10'>

      <button class="bg- w-65 h-16 rounded-[60px] mt-7 hover:bg-transparent bg-backTurquesa text-white font-workSans hover:text-white py-2 px-4 border border-white hover:border-verdeOscuro rounded">
        ¡RESERVA CITA!
      </button>
     
    </Link>
  )
}

export default BtnReserva
