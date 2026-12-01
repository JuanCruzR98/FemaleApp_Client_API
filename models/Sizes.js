const {Schema,model} = require('mongoose');

const SizesSchema = new Schema({
    size:{
        type:String,
        required:[true,'La talla no debe de estar vacia']
    },
    state:{
        type:Boolean,
        default:true,
        required:true
    },
    category:{
        type:String,
        required:[true,'La talla debe pertenecer a una clasificación']
    }
},{
    timestamps:true
});

module.exports = model('Size',SizesSchema);