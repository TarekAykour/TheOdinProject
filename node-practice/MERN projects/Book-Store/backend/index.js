import express from "express";
import { PORT, mongoDBURL } from "./config.js";
import mongoose from "mongoose";
import { Book } from "./models/bookModel.js";
import booksRoute from './/routes/booksRoute.js'
import cors from 'cors'


// npm run dev to run express node js server
const app = express();

// parsing request body
app.use(express.json())

app.use(cors())

// allow custom origins
// app.use(cors({
//     origin: 'http://localhost:5173',
//     methods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowedHeaders: ['Content-Type']
// }))


// getting/sending http request
app.get('/', (request, response)=> {
    console.log(request)
    return response.status(234).send('The first MERN app after 4 years!!d')
})

app.use('/books', booksRoute)


// connect db
mongoose
.connect(mongoDBURL)
.then(()=> {
    console.log('App connected to DB')
    // runnin server
app.listen(PORT, () => {
    console.log('App is listening to port!!!' + PORT)
})
})
.catch((error)=> {
    alert(error)
})