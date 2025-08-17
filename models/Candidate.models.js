let User = require('./User.models')
let mongoose = require('mongoose');

let CandidateSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    photo: {
        type: String,
        required: true
    },
    partyName: {
        type: String,
        required: true

    },
    partysymbol: {
        type: String,
        required: true
    },
    Votes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },],

}, { timestamps: true })

const Candidate = mongoose.model('Candidate', CandidateSchema)

module.exports = Candidate;