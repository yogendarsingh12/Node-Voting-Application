const express = require('express')
const app = express()
const port = 3000
const bodyparser=require("body-parser")
const db=require('./db')

app.use(bodyparser.json())

let UserRoutes=require('./routes/User.routes')
let CandidateRoutes=require('./routes/Candidate.routes')

app.use('/',UserRoutes)
app.use('/candidate',CandidateRoutes)


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
