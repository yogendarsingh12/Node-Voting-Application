const Candidate = require('../models/Candidate.models')


const registerCandidate = async (req, res) => {
    try {
        let data = req.body
        if (!data) return res.status(500).json({ error: "candidate data not fulfiled" })
        let newCandidate = new Candidate(data);
        let save = await newCandidate.save()
        console.log("candidate save")
        res.status(201).json({ save })


    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "candidate did not saved" })

    }

}

const updateCandidateinfo =async (req, res) => {
    try {
        let candidateId = req.params.id;
        let candidateUpdateData = req.body;
        if (!candidateId) return res.status(404).json({ error: "id not found" })
        if (!candidateUpdateData) return res.status(404).json({ error: "updated data not found" });
        let updateData=await Candidate.findByIdAndUpdate(candidateId, candidateUpdateData, {
            new: true,
            runValidators: true
        });
        console.log("candidate data updated")
        res.status(200).json(updateData)

    } catch (error) {
        console.log(error)
        res.status(500).json({error:"internal server error"})

    }


}

const deleteCandidate = async (req, res) => {
    try {
        let id = req.params.id;
        let deleteCandidate = await Candidate.findOneAndDelete({ _id: id })
        console.log("candidate deleted")
        res.status(200).json(deleteCandidate)

    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "error while deleteing candidate" })
    }

}

const getallCandidate = async (req, res) => {
    try {
        let allcandidates = await Candidate.find()
        console.log(typeof (allcandidates))
        res.status(200).json(allcandidates)
    } catch (error) {
        console.log(error)
        res.status(500).json({ error: "internal error while fetching data of candidate" })
    }

}

module.exports = {
    registerCandidate,
    updateCandidateinfo,
    deleteCandidate,
    getallCandidate
}





