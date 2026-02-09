import React, { createContext, useState, useEffect, useContext } from 'react'
import { AuthContext } from './AuthContext'
import toast from 'react-hot-toast'

export const ServiciosContext = createContext()

export function ServiciosProvider({ children }) {
  const { token } = useContext(AuthContext)
  const [servicios, setServicios] = useState([])

  const obtenerServicios = () => {
    fetch('http://localhost:3000/servicios')
      .then((response) => response.json())
      .then((data) => {
        setServicios(data.servicios || data) 
      })
      .catch((error) => console.error("Error al obtener servicios:", error))
  }

  useEffect(() => {
    obtenerServicios()
  }, [])

  const crearServicio = (servicio) => {
    fetch('http://localhost:3000/servicios/nuevo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token, 
      },
      body: JSON.stringify(servicio),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data) {
          toast.success('Servicio creado con éxito')
          obtenerServicios() 
        }
      })
      .catch((error) => toast.error('Error al crear el servicio'))
  }

  const editarServicio = (id, servicioActualizado) => {
    fetch(`http://localhost:3000/servicios/editar/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token,
      },
      body: JSON.stringify(servicioActualizado),
    })
      .then((response) => response.json())
      .then((data) => {
        toast.success('Servicio editado con éxito')
        obtenerServicios()
      })
      .catch((error) => toast.error('Error al editar el servicio'))
  }

  const eliminarServicio = (id) => {
    fetch(`http://localhost:3000/servicios/eliminar/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': token,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        toast.success('Servicio eliminado con éxito')
        obtenerServicios()
      })
      .catch((error) => toast.error('Error al eliminar el servicio'))
  }

  const serviciosContextValue = {
    servicios,
    crearServicio,
    editarServicio,
    eliminarServicio,
    obtenerServicios,
  }

  return (
    <ServiciosContext.Provider value={serviciosContextValue}>
      {children}
    </ServiciosContext.Provider>
  )
}