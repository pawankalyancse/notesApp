import { useState } from 'react'
import axios from 'axios'

const SearchNotes = () => {

    let [search, setSearch] = useState("")
    let [notes, setNotes] = useState([]);

    let onChangeEvent = (event) => {
        if (event.target.name === "searching") {
            setSearch(event.target.value)
        }
    }

    let handleSearchEvent = async () => {
        try {
            let response = await axios.get(`http://localhost:1818/note?tag=${search}`)
            let allNotes = response.data
            // let filteredNotes = allNotes.filter((note) => (note.tags.includes(search)))
            // setNotes(filteredNotes)
            setNotes(allNotes)

        } catch (error) {
            alert(`failed to Search with status ${error.response?.status}, error: ${error.response?.data?.message}`)

        }

    }

    let handleDeleteEvent = async (event) =>{
        try {
            let noteId = event.target.id;
            await axios.delete(`http://localhost:1818/note/${noteId}`)
            let updatedNotes = notes.filter((note) => note._id !== noteId);
            setNotes(updatedNotes)
        } catch (error) {
            alert(`failed to delete with status ${error.response?.status}, error: ${error.response?.data?.message}`)
        }
    }

    return (
        <div>
            <input onChange={onChangeEvent} placeholder='Search for Tags' name='searching' />
            <button onClick={handleSearchEvent}>search</button>
            {
                notes.map((note, index) => {
                    return (
                        <div key={index} style={{
                            border: "1px solid black",
                            padding: "10px",
                            margin: "7px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            gap: "10px"
                        }}>
                            <div>Title: {note.title}</div>
                            <div>Description: {note.description}</div>
                            <div>Tags: {note.tags.join(",")}</div>
                            <button id={note._id} onClick={handleDeleteEvent}>delete</button>
                        </div>
                    )
                })
            }
        </div>
    );
}

export default SearchNotes;
