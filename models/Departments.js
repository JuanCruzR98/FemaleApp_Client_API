const {Schema,model} = require('mongoose');

const DepartmentsSchema = new Schema({
    departmentname:{
        type:String,
        required:[true, 'El departamento es obligatorio'],
        unique:true,
    },
    state:{
        type:Boolean,
        default:true,
        required:true
    },
    description:{
        type:String,
    }
},
{timestamps:true});

DepartmentsSchema.method('toJSON', function(){
    const {_id,__v,...object} = this.toObject();
    object.id = _id;
    return object;
})

module.exports = model('Department', DepartmentsSchema);