const { request, response } = require("express");
const mongoose = require("mongoose");
const { Section } = require("../models");

const getSections = async (req = request, res = response,) => {
   const {uid} = req.body;
   const {page = 0, limit=10} = req.query;
   
    if(!uid){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor inicie sesion nuevamente, si este error continua por favor contacte a soporte'
        })
    }
    try{

        const [total,sections] = await Promise.all([
            Section.countDocuments({state:true}),
            Section.find({state:true}).populate('department','departmentname')
            .skip(Number(page>0?(page-1)*limit:page))
            .limit(Number(limit)),
        ])
        res.status(200).json({
            ok:true,
            total,
            sections,
        })
    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg: 'Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte'
        })
    }
}

const getSection = async (req=request, res=response) =>{
    const {dudi:id} = req.params;
    try{
        const section = await Section.findById(id).populate('department','departmentname');
        if(!section.state){
            return res.status(400).json({
                ok:false,
                msg:'Seccion no existe'
            })
        }
        res.status(200).json({ok:true,section})

    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg: 'Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte'
        });
    }
}
const getSectionByDepartment = async (req=request, res=response) =>{
    const {dudi:id} = req.params;
    console.log(id);
    try{
        // const section = await Section.find({department:id,state:true}).populate({path:'departments',select:'departmentname -_id'}).select();
        const section = await Section.aggregate([
            {$match:{state:true,department:new mongoose.Types.ObjectId(id)}},
            {$lookup:{from:'departments',localField:'department',foreignField:'_id',as:'department'}},
            {$unwind:'$department'},
            {$sort:{createdAt:-1}},
            {$project:{_id:0,value:"$_id",label:"$sectionname",department:"$department.departmentname"}},

        ])
          
          console.log(section);
        
        res.status(200).json({ok:true,section})

    }catch(err){
        console.log(err);
        res.status(500).json({
            ok:false,
            msg: 'Un error a ocurrido intente nuevamente, si este error continua por favor contacte a soporte'
        });
    }
}



module.exports = {
    getSections,
    getSection,
    getSectionByDepartment
}