const {Schema,model} = require('mongoose');

const ProductsSchema = new Schema({
    productname:{
        type:String,
    },
    description:{
        type:String,
    },
    price:{
        type:Schema.Types.Decimal128,
        required:[true,'debe contener un precio']
    },
    pmarca:{
        type:Schema.Types.ObjectId,
        ref:'Brand',
        required:true,
    },
    pdepartment:{
        type:Schema.Types.ObjectId,
        ref:'Department',
        required:true,
    },
    psection:{
        type:Schema.Types.ObjectId,
        ref:'Section',
        required:true,
    },
    state:{
        type:Boolean,
        default:true,
        required:true
    },
    available:{
        type:Boolean,
        required:true,
    },
    iscloth:{
        type:Boolean,
        required:true,
        default:false
    },
    nclicks:{
        type:Schema.Types.Decimal128,
        default:0,
    },
},{
    timestamps: true,
})

ProductsSchema.method('toJSON', function(){
    const {_id,__v,...object} = this.toObject();
    object.id = _id;
    return object;      
})

module.exports = model('Product',ProductsSchema);