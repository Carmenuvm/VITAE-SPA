import React, { useContext } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { ServiciosContext } from '../context/ServiciosContext'
import {
  Card,
  CardHeader,
  CardBody,
  Typography,
  Button,
} from "@material-tailwind/react";
import { Link } from 'react-router-dom'

const Servicios = () => {
  const { servicios } = useContext(ServiciosContext)

  // Esta es la función que te faltaba y por la que se ponía blanca la pantalla
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Filtrando servicios...");
  }

  return (
    <div className='flex flex-col min-h-screen bg-sbeige'>
      <Header condicion={true} />
      
      <main className='flex-grow container mx-auto px-4 py-8'>
        <Typography variant="h2" color="blue-gray" className="mb-8 text-center font-workSans text-verdeOscuro">
          Nuestros Servicios
        </Typography>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
          {servicios && servicios.length > 0 ? (
            servicios.map((item) => (
              <Card key={item._id} className="w-full max-w-[26rem] shadow-lg">
                <CardHeader color="blue-gray">
                  <img
                    src={item.imagen || "https://images.unsplash.com/photo-1544161515-4af6b1d462c2?ixlib=rb-4.0.3"}
                    alt={item.servicio}
                  />
                </CardHeader>
                <CardBody>
                  <div className="mb-3 flex items-center justify-between">
                    <Typography variant="h5" color="blue-gray" className="font-medium">
                      {item.servicio}
                    </Typography>
                  </div>
                  <Typography color="gray">
                    {item.descripcion}
                  </Typography>
                  <Typography variant="h6" color="green" className="mt-2">
                    ${item.precio}
                  </Typography>
                  <Link to="/reserva" className="mt-4 block">
                    <Button size="lg" fullWidth={true} className="bg-verdeOscuro">
                      Reservar Ahora
                    </Button>
                  </Link>
                </CardBody>
              </Card>
            ))
          ) : (
            <div className="col-span-full text-center py-10">
              <Typography variant="h5" color="blue-gray">
                Cargando servicios disponibles...
              </Typography>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Servicios