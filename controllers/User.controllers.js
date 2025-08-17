const User=require('../models/User.models.js')

const test=async(req,res)=>{
    await res.status(200).json({message:"tested"})
}
const registerUser=async (req,res)=>{
    try {
        let data=req.body
        if(!data){
            return res.status(400).json({error:"data is not fulfill"})
        }
        //cheking aaddhar
        let {aaddhar}=req.body
        let searchaaddhar= await User.findOne({aaddhar})
        if(searchaaddhar){
            return res.status(400).json({error:"aaddhar alredy exists"})
        }
        let newUser= new User(data);
        let save=await newUser.save()
        console.log("user registred")
        res.status(201).json(save)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({error:"internal server error while registerd data"})
        
    }

}

const loginUser=(req,res)=>{

}

const changeUserPassword=(req,res)=>{

}

const userVoting=(req,res)=>{

}

const userAllCandidates=(req,res)=>{

}

const getUserProfile=(req,res)=>{

}

const logoutUser=(req,res)=>{

}



module.exports={
    registerUser
    ,loginUser
    ,logoutUser
    ,getUserProfile
    ,userVoting
    ,userAllCandidates
    ,changeUserPassword
    ,test
}