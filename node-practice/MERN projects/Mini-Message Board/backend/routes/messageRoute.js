import express from "express"
import { Message } from "../models/messageModel.js";


// const messages = [
//     {
//       text: "Hi there!",
//       user: "Amando",
//       added: new Date()
//     },
//     {
//       text: "Hello World!",
//       user: "Charles",
//       added: new Date()
//     }
//  ];

const router = express.Router()





// posting message
// posting message
// posting message
router.post('/new', async (req, res) => {
    try {
        if (!req.body.user || !req.body.message) {
            return res.status(400).send({ message: 'Fill in all required fields' });
        }

       const newMessage = {
        user: req.body.user, 
        message: req.body.message,
        added: new Date()
       }

       const message = await Message.create(newMessage)
        return res.status(201).send(message);
    } catch (err) {
        console.log(err.message);
        res.status(500).send({ message: err.message });
    }
});



// getting all the messages
router.get('/', async(req,res)=> {
    try {
        const messages = await Message.find({})
        return res.status(201).send({
            count: messages.length,
            data: messages
        })
    }catch(err){
        console.log(err.messages)
        res.status(500).send({message: err.message})
    }
})


export default router;