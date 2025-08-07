const express = require('express');
const cors = require('cors');
const app = express()
require('dotenv').config();
app.use(cors());
app.use(express.json());
const schoolRoutes = require('./routes/schoolRoutes')
const port = process.env.PORT || 5000;

app.use('/',schoolRoutes)
app.listen(port,()=>{
    console.log(`School management server is running at server ${port}`)
})