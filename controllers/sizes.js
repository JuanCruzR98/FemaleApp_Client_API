const { request, response } = require("express");
const { Size } = require("../models");

const getSizesAll = async (req = request, res = response)=>{
    const {uid} = req.body;
    if(!uid) return res.status(401).json({
        ok:false,
        msg: 'Un error a ocurrido, por favor inicie sesion nuevamente, si este error continua por favor contacte a soporte'
    })
    try{
        const colours = await Colour.aggregate([
            {$match:{state:true}},
            {$project:{
                _id:0,
                value:"$_id",
                label:"$colourname",
                colour:"$colourcode"
            }}
        ]);
        res.status(200).json({
            ok: true,
            colours: colours
        })

    }catch(e){
        console.log(e);
        res.status(500).json({ok:false, msg:"Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte"})
    }
}

const getSizesPage = async (req = request, res = response) => {
   const {uid} = req.body;
   const {page = 0, limit=10} = req.query;
   
    if(!uid){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor inicie sesion nuevamente, si este error continua por favor contacte a soporte'
        })
    }
    try{

        const [total,sizes] = await Promise.all([
            Size.countDocuments({state:true}),
            Size.find({state:true})
            .skip(Number(page>0?(page-1)*limit:page))
            .limit(Number(limit)),
        ])
        res.status(200).json({
            ok:true,
            total,
            sizes,
        })
    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg: 'Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte'
        })
    }
}

const getSize = async (req=request, res=response) =>{
    const {dudi:id} = req.params;
    try{
        const size = await Size.findById(id);
        if(!size.state){
            return res.status(400).json({
                ok:false,
                msg:'la talla no existe'
            })
        }
        res.status(200).json({ok:true,size})

    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg: 'Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte'
        });
    }
}

module.exports = {
    getSizesAll,
    getSizesPage,
    getSize,
}