const { request, response } = require("express");
const { Colour } = require("../models");

const getColoursAll = async (req = request, res = response)=>{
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

const getColoursPage = async (req = request, res = response) => {
   const {uid} = req.body;
   const {page = 0, limit=10} = req.query;
   
    if(!uid){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor inicie sesion nuevamente, si este error continua por favor contacte a soporte'
        })
    }
    try{

        const [total,colours] = await Promise.all([
            Colour.countDocuments({state:true}),
            Colour.find({state:true})
            .skip(Number(page>0?(page-1)*limit:page))
            .limit(Number(limit)),
        ])
        res.status(200).json({
            ok:true,
            total,
            colours,
        })
    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg: 'Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte'
        })
    }
}

const getColour = async (req=request, res=response) =>{
    const {dudi:id} = req.params;
    try{
        const colour = await Colour.findById(id);
        if(!colour.state){
            return res.status(400).json({
                ok:false,
                msg:'Seccion no existe'
            })
        }
        res.status(200).json({ok:true,colour})

    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg: 'Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte'
        });
    }
}

module.exports = {
    getColoursAll,
    getColoursPage,
    getColour,
}