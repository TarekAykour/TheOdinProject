import dotenv from "dotenv"
import express from "express";
import cors from 'cors'
import messageRoute from "./routes/messageRoute.js"
import mongoose from "mongoose";


dotenv.config()

// .env 
const PORT = process.env.PORT
const MONGODBURL = process.env.DBURL.toString()
const DBPASSWORD = process.env.DBPASSWORD

// npm run dev to run express node js server
const app = express();

// parsing request body
app.use(express.json())

app.use(cors())

// getting/sending http request
app.get('/', (request, response)=> {
    console.log(request)
    return response.status(234).send('The first MERN app after 4 years!!d')
})

app.use('/messageBoard', messageRoute)

// connect db
mongoose
.connect(MONGODBURL)
.then(()=> {
    console.log('App connected to DB')
    // runnin server
app.listen(PORT, () => {
    console.log('App is listening to port!!!' + PORT)
})
})
.catch((error)=> {
    console.log(error)
})