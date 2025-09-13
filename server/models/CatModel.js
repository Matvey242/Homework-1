import mongoose from 'mongoose'

const catSchema = mongoose.Schema(
    {
        name: {type: String, required: true},
        description: {type: String, required: true}
    }
)

const Cat = new mongoose.model('Cat', catSchema)
export default Cat