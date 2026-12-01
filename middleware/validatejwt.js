const {request, response} = require("express");
const {validationResult} = require("express-validator");
const jwt = require("jsonwebtoken");

const validateJwt = (req = request, res = response, next)=>{
    const token = req.headers['x-token'];
    if(!token){
        return res.status(401).json({
            ok:false,
            msg:"No hay token en la peticion"
        })
    }
    
    try{
        const {uuid, user} = jwt.verify(token,process.env.SOPKJwt);
        req.body.uid = uuid;
        req.body.user = user;
    }catch(e){
        console.error(e);
        return res.status(401).json({
            ok:false,
            msg:"Token no valido o vencido"
        })
    }
  
    // 
    next();
}
module.exports = {
    validateJwt
} 