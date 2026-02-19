import mongoose from "mongoose";


// model schema just like models in Django
const bookSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true
        },
        author: {
            type: String,
            required: true
        },
        pages: {
            type: Number,
            required: true
        },
        publishYear: {
            type: Number,
            required: false
        },
    },

    {
        timestamps: true
    }
)

export const Book = mongoose.model('Book', bookSchema)