const {Schema,model} = require('mongoose');

const ProductSizesSchema = new Schema({
    product:{
        type:Schema.Types.ObjectId,
        ref:'Product',
        required: true,
    },
    size:{
        type:Schema.Types.ObjectId,
        ref:'Size',
        required: true,
    }
},{
    timestamps:true
})

module.exports = model('ProductSize',ProductSizesSchema);