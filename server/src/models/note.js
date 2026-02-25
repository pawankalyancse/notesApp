const { Schema, model } = require('mongoose')

const notesSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    description: {
        type: String,
        required: true,
        trim: true,
    },
    tags: {
        type: [String],
        required: true,
    }
}, {
    timestamps: true,
})

module.exports = model('Note', notesSchema, 'Notes');