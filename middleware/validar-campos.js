const {request, response} = require("express");
const {validationResult} = require("express-validator")
const mongoose = require("mongoose");

const validarCampos = (req = request, res = response, next) => {
    const {errors} = validationResult(req);
   
    if(errors.length>0){
        return res.status(400).json({
            ok:false,
            errors:errors
        })
    }

    next();
}

const validateMongoIdArr = (arr,campo)=>{
    for(mongoId of arr){
        if(!mongoose.Types.ObjectId.isValid(mongoId)){
            throw new Error(`uno o varios de id ${campo} no son validos`)
        }
    }
    return true
}

module.exports = {
    validarCampos,
    validateMongoIdArr
}