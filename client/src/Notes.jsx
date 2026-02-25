import axios from 'axios';
import {useState} from 'react';

const Notes = () => {
    let [notes, setNotes] = useState([])
    const fetchNotes = async () => {
        try {
            let response = await axios.get('http://localhost:1818/note')
            setNotes(response.data)
        } catch (error) {
            alert('failed to fetch')
            console.error(error);
        }
    }
    return (
        <div>
            <button onClick={fetchNotes}>fetchNotes</button>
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
                        </div>
                    )
                })
            }
        </div>
    );
}

export default Notes;