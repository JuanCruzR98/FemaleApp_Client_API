const {Schema,model} = require('mongoose');

const ImagesSchema = new Schema({
    imgname:{
        type:String,
        required:true,
    },
    url:{
        type:String,
        required:true
    },
    position:{
        type:Schema.Types.BigInt,
        required:true 
    },
    product:{
        type:Schema.Types.ObjectId,
        ref:'Product',
        required:true,

    }
},{
    timestamps:true
});

module.exports = model('Image',ImagesSchema);