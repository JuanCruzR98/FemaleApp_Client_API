const {check} = require('express-validator');
const { Department, Section, Brand, Colour, Size, Product, User } = require("../models")

const departmentExist = async (id="")=>{
    const department = await Department.findById({_id:id});
    if(!department){
        throw new Error(`El departamento con id ${id} no existe`)
    }
}

const sectionExist = async (id="")=>{
    const section = await Section.findById({_id:id});
    if(!section){
        throw new Error(`La seccion con id ${id} no existe`)
    }
}

const brandExist = async (id="")=>{
    const brand = await Brand.findById({_id:id});
    if(!brand){
        throw new Error(`La marca con id ${id} no exist`)
    }
}

const colourExist = async (id="")=>{
    const colour = await Colour.findById({_id:id});
    if(!colour){
        throw new Error(`El color con id ${id} no existe`)
    }
}

const sizeExist = async (id="")=>{
    const size = await Size.findById({_id:id});
    if(!size){
        throw new Error(`La talla con id ${id} no existe`)
    }
}

const checkSizesArray = async (arraySizes)=>{
    for (size of arraySizes){
        const sizedb = await Size.findById({_id:size});
        if(sizedb==null){
            throw new Error(`Una o varias tallas proporcionadas no existen`)
        }
    }
}
const checkColoursArray = async (arrayColours)=>{
    for (colour of arrayColours){
        const colourdb = await Colour.findById({_id:colour});
        if(colourdb==null){
            throw new Error(`Una o varios colores proporcionados no existen`)
        }
    }
}

const productExists = async (id="")=>{
    const product = await Product.findById({_id:id});
    if(!product){
        throw new Error(`El producto con id ${id} no existe`);
    }
}

const userExist = async (id="")=>{
    const user = await User.findById({_id:id,});
    if(!user){
        throw new Error(`El usuario con id ${id} no existe`)
    }
}

module.exports = {
    departmentExist,
    sectionExist,
    brandExist,
    colourExist,
    sizeExist,
    checkSizesArray,
    checkColoursArray,
    productExists,
    userExist,
}