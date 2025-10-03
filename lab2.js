import mongoose, { Schema } from "mongoose";

const problemSchema = new Schema(
    {
        title: { 
            type: String, 
            required: true 
        },  
        type: { 
            type: String, 
            required: true 
        },
        difficulty: { 
            type: String, 
            required: true 
        },
        score: { 
            type: Number, 
            required: true
        },
        description: { 
            type: String, 
            required: true 
        },
        testcases: [
            {
              input: String,
              output: String
            }
        ]
    },
    {
        timestamps: true,
    }
);

const Problem = mongoose.models.Problem || mongoose.model("Problem", problemSchema);
export default Problem;