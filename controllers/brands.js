const { request, response } = require("express");
const bcrypt = require("bcryptjs");
const { Brand } = require("../models");

const getBrandsAll = async (req = request, res = response)=>{
    const {uid} = req.body;
    const sessionId = req.headers['x-session-id'];
    
    if(!uid) return res.status(401).json({
        ok:false,
        msg: 'Un error a ocurrido, por favor inicie sesion nuevamente, si este error continua por favor contacte a soporte'
    })
    if(!bcrypt.compareSync(uid,sessionId)){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
        })
    }
    try{
        const brands = await Brand.aggregate([
            {$match:{state:true}},
            {$project:{_id:0,value:"$brandname",label:"$brandname"}}
        ]);
        res.status(200).json({
            ok: true,
            brands: brands
        })

    }catch(e){
        console.log(e);
        res.status(500).json({ok:false, msg:"Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte"})
    }
}


module.exports = {
    getBrandsAll,
}