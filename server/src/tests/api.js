const axios = require('axios');

const createNote = async (title, description, tags) => {
    try {
        let response = await axios.post('http://localhost:1818/note', {title, description, tags});
        console.log(response.data);
    } catch (error) {
        console.error(error.response.data);
    }
}

const fetchNotes = async () => {
    try {
        let response = await axios.get('http://localhost:1818/note')
        console.log(response.data);
    } catch (error) {
        console.error(error.response.data);
    }
}

// createNote("test", "testing...", []);
createNote("test", "testing...", ["test", "testing", "hello"]);
// fetchNotes()