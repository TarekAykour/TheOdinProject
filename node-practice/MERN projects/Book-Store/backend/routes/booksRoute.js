import express  from "express";
import { Book } from "../models/bookModel.js";

const router = express.Router()


// route for saving a new book
router.post('/', async (req, res)=> {
    try{
        if(
            !req.body.title ||
            !req.body.author ||
            !req.body.pages ||
            !req.body.publishYear
            
        ){
            return res.status(400).send({
                message: 'Fill in all required fields'
            })
        }

        // if no err, create newbook
        const newBook = {
            title: req.body.title,
            author: req.body.author,
            pages : req.body.pages,
            publishYear: req.body.publishYear
           
        };
        
        // test with postman when sending request
        const book = await Book.create(newBook);

        return res.status(201).send(book);

    }catch (err) {
        console.log(err.message)
        res.status(500).send({message: err.message})
    }
})


// get all books from database
router.get('/', async (req, res)=> {
   try{
        const books = await Book.find({})

        return res.status(201).send({
            count: books.length,
            data: books
        })
   }catch(err){
        console.log(err.message)
        res.status(500).send({ message: err.message})
   }
})

// getting specific data
// : means parameter
router.get('/:id', async (req, res)=> {
    try{
         const {id} = req.params
        
         const book = await Book.findById(id)

         return res.status(200).send(book)
    }catch(err){
         console.log(err.message)
         res.status(500).send({ message: err.message})
    }
 })

// updating 
router.put('/:id', async (req, res)=> {
    try{
         if(
            !req.body.title ||
            !req.body.author ||
            !req.body.pages ||
            !req.body.publishYear
            
        ){
            return res.status(400).send({
                message: 'Fill in all required fields'
            })
        }
         const {id} = req.params
         const result = await Book.findByIdAndUpdate(id, req.body)
        if(!result)
        {
            return res.status(404).json({message: 'Book not found'})
        }

         return res.status(200).send({message: 'Book updated succesfully'})
    }catch(err){
         console.log(err.message)
         res.status(500).send({ message: err.message})
    }
 })

// route for deleting a book
router.delete('/:id', async(req,res)=> {
    try{
        const {id} = req.params

        const result = await Book.findByIdAndDelete(id)

        if(!result) {
            return res.status(404).json({message: 'Book not found'})
        }

        return res.status(200).send({message: 'Book deleted successfully '})

    }catch (err){
        console.log(err.message)
    }
})


export default router;