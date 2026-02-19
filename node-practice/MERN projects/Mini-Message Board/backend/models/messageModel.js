import mongoose from "mongoose";


const messageSchema = mongoose.Schema(
    {
        user: {
            type: String,
            required: true
        },
        message: {
            type: String,
            required: true
        }
    },

    {
        timestamps: true
    }
)


export const Message = mongoose.model('Message', messageSchema)