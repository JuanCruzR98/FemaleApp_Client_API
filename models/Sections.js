const {Schema,model} = require('mongoose');

const SectionsSchema = new Schema({
    sectionname:{
        type:String,
        required:[true,'El nombre de la seccion es obligatoria']
    },
    description:{
        type:String,
    },
    state:{
        type:Boolean,
        default:true,
        required:true
    },
    department:{
        type:Schema.Types.ObjectId,
        ref:'Department',
        required:true,
    }
},{timestamps:true});

module.exports = model('Section', SectionsSchema);