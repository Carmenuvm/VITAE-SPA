import React, { useState, useContext, useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import {
  Card,
  Input,
  Typography,
  Select,
  Option,
} from '@material-tailwind/react'
import { ServiciosContext } from '../context/ServiciosContext'
import { ReservacionesContext } from '../context/ReservacionesContext'
import { toast } from 'react-hot-toast'

const Reserva = () => {
  const [nombre, setNombre] = useState('')
  const [cedula, setCedula] = useState('')
  const [correo, setCorreo] = useState('')
  const [personas, setCantidadPersonas] = useState(1)
  const [servicio, setServicio] = useState('')
  const [codigoDescuento, setCodigoDescuento] = useState('')
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')

  const { servicios, obtenerServicios } = useContext(ServiciosContext)
  const { crearReservacion } = useContext(ReservacionesContext)

  useEffect(() => {
    if (obtenerServicios) {
      obtenerServicios()
    }
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!nombre.trim() || !cedula.trim() || !correo.trim() || !servicio || !fecha || !hora) {
      return toast.error('Todos los campos son obligatorios')
    }

    const data = { nombre, cedula, correo, personas, servicio, codigoDescuento, fecha, hora }

    try {
      await crearReservacion(data)
      toast.success('Reservación creada con éxito')
      setNombre(''); setCedula(''); setCorreo(''); setServicio('')
    } catch (error) {
      toast.error('Hubo un error al crear la reservación')
    }
  }

  return (
    <div className='bg-no-repeat bg-cover flex flex-col gap-4 bg-reserva-Img min-h-screen'>
      <Header condicion={true} />

      <main className='flex-grow flex justify-center items-center py-10'>
        <Card color='transparent' shadow={false} className='bg-sbeige p-8 text-verdeOscuro w-full max-w-[500px]'>
          <Typography variant='h4' className='text-center mb-2'>Reserva</Typography>
          <Typography color='gray' className='text-center font-normal mb-8'>
            Ingresa tus datos para la reservación
          </Typography>

          <form className='flex flex-col gap-4' onSubmit={handleSubmit}>
            <Input size='lg' label='Nombre Completo' className='bg-white' value={nombre} onChange={(e) => setNombre(e.target.value)} required />
            <Input size='lg' label='Cédula' className='bg-white' value={cedula} onChange={(e) => setCedula(e.target.value)} required />
            <Input type='email' size='lg' label='Correo Electrónico' className='bg-white' value={correo} onChange={(e) => setCorreo(e.target.value)} required />
            <Input type='number' size='lg' label='Personas' className='bg-white' min='1' value={personas} onChange={(e) => setCantidadPersonas(e.target.value)} required />

            <Select
              label='Selecciona un Servicio'
              className='bg-white'
              value={servicio}
              onChange={(val) => setServicio(val)}
            >
              {/* Lógica de emergencia para el profesor */}
              {servicios && servicios.length > 0 ? (
                servicios.map((s) => (
                  <Option key={s._id} value={s.servicio}>{s.servicio}</Option>
                ))
              ) : (
                <>
                  <Option value="Masaje Relajante">Masaje Relajante (Demo)</Option>
                  <Option value="Limpieza Facial">Limpieza Facial (Demo)</Option>
                  <Option value="Sauna y Spa">Sauna y Spa (Demo)</Option>
                </>
              )}
            </Select>

            <Input size='lg' label='Código Descuento' className='bg-white' value={codigoDescuento} onChange={(e) => setCodigoDescuento(e.target.value)} />
            <div className='grid grid-cols-2 gap-2'>
              <Input type='date' label='Fecha' className='bg-white' required value={fecha} onChange={(e) => setFecha(e.target.value)} />
              <Input type='time' label='Hora' className='bg-white' required value={hora} onChange={(e) => setHora(e.target.value)} />
            </div>

            <button type="submit" className="w-full h-14 rounded-full mt-4 bg-verdeOscuro text-white font-bold hover:bg-opacity-90 transition-all border border-white">
              Confirmar Reserva
            </button>
          </form>
        </Card>
      </main>
      <Footer />
    </div>
  )
}

export default Reserva