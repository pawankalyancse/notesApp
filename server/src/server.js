require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { connectDB, disconnectDB } = require('./db')
const notesModel = require('./models/note');

const app = express()
const PORT = 1818

app.use(cors({ origin: "http://localhost:3000", methods: ["GET", "POST", "PUT", "DELETE"] }))

app.use(express.json()) // parses incoming data into json format and adds to req.body

app.post('/note', async (req, res) => {
    try {
        let note = req.body
        let addedNote = await notesModel.create(note)
        return res.status(201).send(addedNote)
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' })
    }
})

app.get('/note', async (req, res) => {
    try {
        let { tag } = req.query;
        let filters = {};
        if (tag) {
            filters = { tags: tag };
        }
        let notes = await notesModel.find(filters)
        return res.status(200).send(notes)
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' })
    }
})

app.get('/note/:noteId', async (req, res) => {
    try {
        let { noteId } = req.params
        let note = await notesModel.findById(noteId)
        if (!note) {
            return res.status(404).send({ message: 'Note does not exist' })
        }
        return res.status(200).send(note)
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' })
    }
})

app.get('/note/:noteId/tags', async (req, res) => {
    try {
        let { noteId } = req.params
        let note = await notesModel.findById(noteId, { tags: 1, _id: 0 })
        if (!note) {
            return res.status(404).send({ message: 'Note does not exist' })
        }
        return res.status(200).send(note.tags)
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' })
    }
})

app.put('/note/:noteId', async (req, res) => {
    try {
        let { noteId } = req.params
        let data = req.body
        let note = await notesModel.findByIdAndUpdate(noteId, {
            $set: data
        }, { new: true })
        return res.status(200).send(note)
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' })
    }
})

app.delete('/note/:noteId', async (req, res) => {
    try {
        let { noteId } = req.params
        await notesModel.findByIdAndDelete(noteId)
        return res.status(200).send({ message: "Deleted Successfully" })
    } catch (error) {
        return res.status(500).send({ message: error.message || 'Internal Server Error' })
    }
})

app.use((_, res) => {
    return res.sendStatus(404);
})

const startServer = async () => {
    try {
        await connectDB()
        app.listen(PORT, async (err) => {
            if (err) {
                console.log(`⛔ server failed to start: ${err}`);
                await disconnectDB()
                return
            }
            console.log(`✅ Server listening at port ${PORT}`);
        })
    } catch (error) {
        console.log("⛔ Failed to Connect to DB");
        console.error(error)
    }
}


startServer()