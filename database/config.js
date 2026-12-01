const mongoose = require('mongoose');

const dbConnection = async () =>{
    try{
       await mongoose.connect(process.env.DB_CNN);
       console.log('connected to db')
    }catch(e){
        console.log(e);
        throw new Error('Error en la conexion a la base de datos');
    }
}

module.exports = {
    dbConnection,
}