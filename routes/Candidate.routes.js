let {registerCandidate,getallCandidate,deleteCandidate,updateCandidateinfo}=require('../controllers/Candidate.controllers')
let express=require('express');
let router=express.Router()

router.route('/register').post(registerCandidate);
router.route('/allcandidate').get(getallCandidate);
router.route('/delete/:id').delete(deleteCandidate);
router.route('/update/:id').put(updateCandidateinfo);



module.exports=router