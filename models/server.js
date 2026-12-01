const express = require('express');
const cors = require('cors');
const { dbConnection } = require('../database/config');

class Server{

    

    constructor(){
         
        this.app = express();
        this.port = process.env.PORT;
        // this.corsOptions = {
        //     origin: 'http://10.3.32.102:5173', // Permite solo este origen
        //     methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Métodos permitidos
        //     credentials: false, // Permite cookies y encabezados de autenticación
        //     optionsSuccessStatus: 204, // Respuesta para solicitudes OPTIONS
        //   };
        
        this.conectarDB();

        this.middlewares();
        
        this.routes();

        
    }

    async conectarDB(){
        await dbConnection();
    }

    middlewares(){
        
        this.app.use(cors());
        this.app.use(express.static('public'));
        this.app.use(express.json());
    }


    routes(){
        this.app.use('/api/ci/auth',require('../routes/auth'));
        this.app.use('/api/ci/departments',require('../routes/departmen'));
        this.app.use('/api/ci/sections',require('../routes/sections'));
        this.app.use('/api/ci/brands',require('../routes/brands'));
        this.app.use('/api/ci/colours',require('../routes/colour'));
        this.app.use('/api/ci/sizes',require('../routes/sizes'));
        this.app.use('/api/ci/products',require('../routes/products'));
    }

    listen(){
        this.app.listen(this.port,()=>{
            console.log('listening on port '+this.port)
        })
    }   
}

module.exports = Server;