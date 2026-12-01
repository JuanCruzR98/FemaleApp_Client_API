const {Schema,model} = require('mongoose');

const BrandsSchema = new Schema({
    brandname:{
        type: String,
        required: [true,'El nombre de la marca es requerido'],
        unique: true,
    },
    state:{
        type:Boolean,
        default:true,
        required:true
    },
    description:{
        type: String,
    }
},{
    timestamps:true
});

module.exports = model('Brand',BrandsSchema);