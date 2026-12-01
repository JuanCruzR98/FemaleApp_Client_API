const { request, response } = require("express");
const bcrypt = require("bcryptjs");
const { v4:uuidv4 } = require('uuid');
const { generateJwt } = require("../helpers/generateJwt");

const createSession = async (req = request,res = response)=>{
    try{
        const sessionId = uuidv4();
        const token = await generateJwt(sessionId);
        const salt = bcrypt.genSaltSync(4);
        const secureSession = bcrypt.hashSync(sessionId,salt);
        return res.json({ok:true,msg:"created",token,sessionId:secureSession});
    }catch(e){
        console.log(e);
        res.status(500).json({
            ok:false,
            msg:"Contacte a soporte",
        })
    }           
}

const renewUser = async (req = request,res = response)=>{
    const {uid,user,sessionId} = req.body;
    const token = await generateJwt(uid,user);
    res.json({
        state:'ok',
        msg:'renewed',
        token
    })
}

module.exports = {
    renewUser,
    createSession
}