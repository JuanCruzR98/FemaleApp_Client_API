const {Schema,model} = require('mongoose');

const ProductColourSchema = new Schema({
    product:{
        type:Schema.Types.ObjectId,
        ref:'Product',
        required: true,
    },
    colour:{
        type:Schema.Types.ObjectId,
        ref:'Colour',
        required: true,
    }
},
{timestamps:true});

module.exports = model('ProductColour', ProductColourSchema)