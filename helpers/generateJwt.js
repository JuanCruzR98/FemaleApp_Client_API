const jwt = require("jsonwebtoken");

const generateJwt = (uid)=>{
    return new Promise((resolve,reject)=>{
        const payload = {
            uuid:uid,
            user:"visitor"
        }
        jwt.sign(payload,process.env.SOPKJwt,{
            expiresIn:'4h'
        },(err,token)=>{
            if(err){
                console.log(err);
                reject('No se pudo crear el token');
            } 

            resolve(token);
        })
    })
}

module.exports = {generateJwt}