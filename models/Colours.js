const {Schema,model} = require('mongoose');

const ColoursSchema = new Schema({
    colourname:{
        type:String,
        required:[true,'debe de incluir el nombre del color'],
        unique:true,
    },
    state:{
        type:Boolean,
        default:true,
        required:true
    },
    colourcode:{
        type:String,
        required:[true,'debe de incluir el codigo del color'],
        unique:true
    }
    
},{
    timestamps: true,
});

module.exports = model('Colour',ColoursSchema);