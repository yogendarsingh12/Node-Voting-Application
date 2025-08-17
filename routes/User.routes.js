let {test,registerUser}=require('../controllers/User.controllers')
let express=require('express');
let router=express.Router()

router.route('/user').get(test);
router.route('/user/register').post(registerUser)




module.exports=router