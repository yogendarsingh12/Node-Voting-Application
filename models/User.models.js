let mongoose=require('mongoose');

let UserSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    mobilenumber:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    },
    aaddharnumber:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true,
    },
     isVote:{
        type:Boolean,
        default:false

    },
})

const User=mongoose.model('User',UserSchema)

module.exports=User