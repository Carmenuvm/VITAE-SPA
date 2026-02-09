const mongoose = require('mongoose')

const connectDB = async () => {
  try {
    // CAMBIAMOS 'hotel' por 'SpaDB' justo después del .net/
    const url = 'mongodb+srv://montillagiljom_db_user:josemontilla1@cluster0.2paavip.mongodb.net/SpaDB?retryWrites=true&w=majority'
    
    await mongoose.connect(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    })
    
    console.log('¡CONECTADO EXITOSAMENTE A LA BASE DE DATOS DEL SPA!')
  } catch (err) {
    console.error('ERROR AL CONECTAR A LA NUBE:', err.message)
  }
}

module.exports = connectDB