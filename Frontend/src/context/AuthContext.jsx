import React, { createContext, useState, useEffect } from 'react'
import jwt_decode from 'jwt-decode';
import toast from 'react-hot-toast'

const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => {
    const tokenFromStorage = localStorage.getItem('token')
    return tokenFromStorage || '' 
  })

  const login = (newToken) => {
    localStorage.setItem('token', newToken)
    setToken(newToken)
    toast.success('Loggeado')
  }

  const logout = () => {
    setToken(null)
    localStorage.removeItem('token')
  }

  useEffect(() => {
    const storedToken = localStorage.getItem('token')
    if (storedToken) {
      try {
        const decodedToken = jwtDecode(storedToken) // <-- CAMBIO AQUÍ
        const currentTime = Date.now() / 1000 

        if (decodedToken.exp < currentTime) {
          logout() 
        } else {
          setToken(storedToken) 
        }
      } catch (error) {
        console.error("Token inválido", error)
        logout()
      }
    }
  }, [])

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export { AuthContext, AuthProvider }