const {request,response} = require('express');
const bcrypt = require("bcryptjs");
const Department = require('../models/Departments')


const getDepartmentsAll = async (req = request, res = response)=>{
    const sessionId = req.headers['x-session-id'];
    const {uid} = req.body;
    
    if(!uid){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
        })
    }

    if(!bcrypt.compareSync(uid,sessionId)){
        return res.status(401).json({
            ok:false,
            msg: 'Un error a ocurrido, por favor recargue la pagina nuevamente, si este error continua por favor contacte a soporte'
        })
    }
    try{
        const department = await Department.aggregate([
            {$match:{state:true}},
            {$project:{_id:0,value:"$departmentname",label:"$departmentname"}}
        ]);
         department.push({value:'all',label:'all'});
        res.status(200).json(
            {
                ok:true,
                department
            })
    }catch(err){
        console.log(err)
        res.status(500).json({
            ok:false,
            msg:'Un error a ocurrido, si esto continua por favor contacte soporte'
        })
    }
}


module.exports = {
    getDepartmentsAll,
}